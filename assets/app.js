(function () {
  'use strict';

  var root = document.getElementById('mv-tp-root');
  if (!root) return;

  var fileInput = document.getElementById('mv-tp-file');
  var drop = document.getElementById('mv-tp-drop');
  var sampleBtn = document.getElementById('mv-tp-sample');
  var clearBtn = document.getElementById('mv-tp-clear');
  var titleInput = document.getElementById('mv-tp-title');
  var channelInput = document.getElementById('mv-tp-channel');
  var metaInput = document.getElementById('mv-tp-meta');
  var durationInput = document.getElementById('mv-tp-duration');
  var safeToggle = document.getElementById('mv-tp-safe');
  var timestampToggle = document.getElementById('mv-tp-timestamp');
  var modeName = document.getElementById('mv-tp-mode-name');
  var stage = document.getElementById('mv-tp-stage');
  var thumbImg = document.getElementById('mv-tp-thumb-img');
  var thumbEmpty = document.getElementById('mv-tp-thumb-empty');
  var safeOverlay = document.getElementById('mv-tp-safe-overlay');
  var durationBadge = document.getElementById('mv-tp-duration-badge');
  var titleOut = document.getElementById('mv-tp-title-out');
  var channelOut = document.getElementById('mv-tp-channel-out');
  var metaOut = document.getElementById('mv-tp-meta-out');
  var avatarLetter = document.getElementById('mv-tp-avatar-letter');
  var downloadBtn = document.getElementById('mv-tp-download');
  var scoreNum = document.getElementById('mv-tp-score-num');

  var state = {
    dataUrl: '',
    name: '',
    width: 0,
    height: 0,
    fileSize: 0,
    objectUrl: null,
    analysis: null
  };

  var modeLabels = {
    home: 'YouTube Home feed',
    search: 'YouTube Search results',
    sidebar: 'YouTube Sidebar (Up next)',
    mobile: 'YouTube Mobile feed'
  };

  function setMode(mode) {
    stage.classList.remove('mv-tp__stage--home', 'mv-tp__stage--search', 'mv-tp__stage--sidebar', 'mv-tp__stage--mobile');
    stage.classList.add('mv-tp__stage--' + mode);
    modeName.textContent = modeLabels[mode] || modeLabels.home;
  }

  function syncMeta() {
    var title = titleInput.value.trim() || 'Your video title goes here';
    var channel = channelInput.value.trim() || 'Your Channel';
    var meta = metaInput.value.trim() || '0 views • just now';
    var duration = durationInput.value.trim() || '0:00';

    titleOut.textContent = title;
    channelOut.textContent = channel;
    metaOut.textContent = meta;
    durationBadge.textContent = duration;
    avatarLetter.textContent = channel.charAt(0).toUpperCase() || 'Y';
  }

  function syncToggles() {
    safeOverlay.classList.toggle('is-hidden', !safeToggle.checked);
    durationBadge.classList.toggle('is-hidden', !timestampToggle.checked);
  }

  function formatBytes(bytes) {
    if (!bytes && bytes !== 0) return '—';
    if (bytes < 1024) return bytes + ' B';
    var kb = bytes / 1024;
    if (kb < 1024) return kb.toFixed(kb >= 100 ? 0 : 1) + ' KB';
    return (kb / 1024).toFixed(2) + ' MB';
  }

  function setCheck(key, status, detail) {
    var row = root.querySelector('[data-check="' + key + '"]');
    var badge = document.getElementById('mv-tp-badge-' + key);
    var detailEl = document.getElementById('mv-tp-check-' + key);
    if (!row || !badge || !detailEl) return;

    row.classList.remove('is-good', 'is-warn', 'is-bad');
    badge.classList.remove('mv-tp__badge--idle', 'mv-tp__badge--good', 'mv-tp__badge--warn', 'mv-tp__badge--bad');

    var label = 'Waiting';
    if (status === 'good') {
      row.classList.add('is-good');
      badge.classList.add('mv-tp__badge--good');
      label = 'Good';
    } else if (status === 'warn') {
      row.classList.add('is-warn');
      badge.classList.add('mv-tp__badge--warn');
      label = 'Check';
    } else if (status === 'bad') {
      row.classList.add('is-bad');
      badge.classList.add('mv-tp__badge--bad');
      label = 'Fix';
    } else {
      badge.classList.add('mv-tp__badge--idle');
    }

    badge.textContent = label;
    detailEl.textContent = detail;
  }

  function resetChecks() {
    setCheck('resolution', 'idle', 'Upload a thumbnail to see details.');
    setCheck('ratio', 'idle', 'Recommended: 1280×720 (16:9).');
    setCheck('filesize', 'idle', 'Keep under 2 MB for fast uploads.');
    setCheck('contrast', 'idle', 'We estimate how readable your thumbnail is at small sizes.');
    scoreNum.textContent = '—';
    var scoreBox = document.getElementById('mv-tp-score');
    if (scoreBox) {
      scoreBox.classList.remove('is-great', 'is-good', 'is-ok', 'is-bad');
      var scoreLabel = scoreBox.querySelector('.mv-tp__score-label');
      if (scoreLabel) scoreLabel.textContent = 'score';
    }
    renderFeedback(null, null);
  }

  function setMeter(name, value) {
    var valEl = document.getElementById('mv-tp-meter-' + name);
    var fillEl = document.getElementById('mv-tp-meter-fill-' + name);
    var box = root.querySelector('.mv-tp__meter[data-meter="' + name + '"]');
    if (value === null || typeof value === 'undefined') {
      if (valEl) valEl.textContent = '—';
      if (fillEl) { fillEl.style.width = '0%'; fillEl.className = 'mv-tp__meter-fill'; }
      if (box) box.className = 'mv-tp__meter';
      return;
    }
    var v = Math.max(0, Math.min(100, Math.round(value)));
    if (valEl) valEl.textContent = v + '/100';
    if (fillEl) {
      fillEl.style.width = v + '%';
      fillEl.className = 'mv-tp__meter-fill ' + (v >= 80 ? 'is-great' : (v >= 60 ? 'is-good' : (v >= 40 ? 'is-ok' : 'is-bad')));
    }
    if (box) box.className = 'mv-tp__meter is-' + (v >= 80 ? 'great' : (v >= 60 ? 'good' : (v >= 40 ? 'ok' : 'bad')));
  }

  function renderTipList(id, items) {
    var el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = '';
    items.forEach(function (t) {
      var li = document.createElement('li');
      li.className = 'mv-tp__tip mv-tp__tip--' + (t.type || 'tip');
      var icon = document.createElement('span');
      icon.className = 'mv-tp__tip-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = t.type === 'bad' ? '!' : (t.type === 'warn' ? '•' : (t.type === 'tip' ? '★' : '✓'));
      var span = document.createElement('span');
      span.className = 'mv-tp__tip-text';
      span.textContent = t.text;
      li.appendChild(icon);
      li.appendChild(span);
      el.appendChild(li);
    });
  }

  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  function renderFeedback(finalScore, info) {
    var panel = document.getElementById('mv-tp-feedback');
    if (!panel) return;
    var verdictEl = document.getElementById('mv-tp-feedback-verdict');
    var titleEl = document.getElementById('mv-tp-feedback-title');
    var textEl = document.getElementById('mv-tp-feedback-text');

    if (!info || finalScore === null) {
      panel.className = 'mv-tp__feedback';
      if (verdictEl) verdictEl.textContent = 'Waiting for thumbnail';
      if (titleEl) titleEl.textContent = 'Upload a thumbnail to get feedback';
      if (textEl) textEl.textContent = 'We\'ll analyze your thumbnail like a designer: clarity, contrast, composition, and click-worthiness — with practical fixes.';
      ['technical','readability','contrast','composition'].forEach(function(k){ setMeter(k, null); });
      renderTipList('mv-tp-tips-priority', []);
      renderTipList('mv-tp-tips-design', []);
      renderTipList('mv-tp-tips-quick', []);
      return;
    }

    var a = info.analysis;
    var priority = [];
    var design = [];
    var quick = [];

    // --- Technical checks & priority ---
    if (info.w < 1280 || info.h < 720) {
      priority.push({type:'bad', text:'Export at 1280×720 px (16:9). Your current size (' + info.w + '×' + info.h + ') can look blurry and unprofessional, especially on desktop.'});
    } else if (info.w !== 1280 || info.h !== 720) {
      priority.push({type:'warn', text:'Use an exact 1280×720 px canvas. You\'re at ' + info.w + '×' + info.h + ', which is okay but not the cleanest YouTube standard.'});
    }
    if (info.diff > 0.08) {
      priority.push({type:'bad', text:'Fix the aspect ratio to 16:9 (1280×720). Current ratio (' + info.ratioLabel + ') will likely be cropped, cutting off text or faces.'});
    } else if (info.diff > 0.02) {
      priority.push({type:'warn', text:'Nudge the canvas to a true 16:9 ratio. Current ratio (' + info.ratioLabel + ') is close but may crop slightly on some surfaces.'});
    }
    if (info.bytes > 2 * 1024 * 1024) {
      priority.push({type:'warn', text:'Compress the file to under 2 MB. Heavy thumbnails can fail or upload slowly (current: ' + formatBytes(info.bytes) + ').'});
    }

    // --- Visual/design analysis ---
    var lowContrast = a && (a.std < 35 || a.edge < 7);
    var midContrast = a && !lowContrast && (a.std < 55 || a.edge < 12);
    var muted = a && (a.sat < 0.10 && a.colorfulness < 0.09);
    var veryDark = a && (a.darkRatio > 0.55 && a.mean < 60);
    var veryBright = a && (a.brightRatio > 0.35 && a.mean > 170);
    var flatBusy = a && (a.std < 28);
    var weakSeparation = a && (Math.abs(a.centerMean - a.borderMean) < 10 && a.std < 48);

    if (lowContrast) {
      priority.push({type:'bad', text:'Readability is weak. Create strong subject/background separation: darken the background 20–30% and brighten the subject, or add a soft shadow/outline behind the subject.'});
    } else if (midContrast) {
      design.push({type:'warn', text:'Contrast is decent but not punchy. Add a subtle rim light, drop shadow, or outline behind the subject/text so it pops at mobile size.'});
    }

    if (weakSeparation) {
      design.push({type:'warn', text:'The subject blends into the background. Make the main subject larger (fill ~40–60% of the frame) and separate it with blur, contrast, or a color block.'});
    }

    if (veryDark) {
      design.push({type:'warn', text:'Overall image is quite dark. Lift exposure on the face/subject and use a bright accent (white/yellow) for the key word so it reads on phones.'});
    } else if (veryBright) {
      design.push({type:'warn', text:'Overall image is very bright. Add a dark gradient or shadow area behind text so your headline doesn\'t disappear.'});
    }

    if (muted) {
      design.push({type:'warn', text:'Colors feel muted. Use 1–2 bold accent colors (brand purple/yellow/lime) for the key word or shape to create a scroll-stopping focal point.'});
    } else if (a && (a.sat > 0.18 || a.colorfulness > 0.12)) {
      // positive signal, no tip needed
    }

    if (flatBusy) {
      design.push({type:'warn', text:'The composition feels flat or busy. Simplify to one clear focal point: 1 subject + 1 short headline + 1 supporting element max.'});
    }

    // --- Quick wins (always practical) ---
    quick.push({type:'tip', text:'Use 3–5 words max. Big, bold type. If you can\'t read it at phone size, make it bigger or cut words.'});
    quick.push({type:'tip', text:'Keep faces, text, and logos inside the safe zone. Avoid the bottom-right corner (time badge covers it).'});
    quick.push({type:'tip', text:'Add a clear emotion or outcome (face reaction, before/after, or the end result) to earn the click.'});
    quick.push({type:'tip', text:'Limit to 2–3 colors and one strong focal point. When everything stands out, nothing stands out.'});

    // de-duplicate and cap
    function cap(arr, n) { return arr.slice(0, n); }
    if (priority.length === 0) {
      priority.push({type:'good', text:'No critical technical issues found. Your thumbnail meets the core size/ratio/file requirements.'});
    }
    priority = cap(priority, 3);
    design = cap(design, 3);
    quick = cap(quick, 3);

    // --- Subscores (designer-style) ---
    var technical = 100;
    if (info.w === 1280 && info.h === 720) technical -= 0;
    else if (info.w >= 1280 && info.h >= 720) technical -= 15;
    else if (info.w >= 640 && info.h >= 360) technical -= 35;
    else technical -= 70;
    if (info.diff > 0.08) technical -= 30;
    else if (info.diff > 0.02) technical -= 12;
    if (info.bytes > 2 * 1024 * 1024) technical -= 18;
    else if (info.bytes > 5 * 1024 * 1024) technical -= 35;
    technical = clamp(technical, 0, 100);

    var readability = 55;
    var contrastScore = 55;
    var composition = 55;
    if (a) {
      readability = clamp((a.std / 70) * 60 + (a.edge / 18) * 40, 0, 100);
      contrastScore = clamp((a.std / 70) * 45 + (a.edge / 18) * 25 + ((a.sat + a.colorfulness) / 0.35) * 30, 0, 100);
      var sep = Math.abs(a.centerMean - a.borderMean);
      composition = clamp(45 + (sep / 30) * 25 + (a.std / 70) * 20 - (flatBusy ? 15 : 0) - (weakSeparation ? 10 : 0), 0, 100);
      if (veryDark || veryBright) { readability -= 10; contrastScore -= 8; }
      if (muted) contrastScore -= 10;
    }
    readability = clamp(readability, 0, 100);
    contrastScore = clamp(contrastScore, 0, 100);
    composition = clamp(composition, 0, 100);

    // --- Verdict ---
    var tier, verdict, title, text;
    if (finalScore >= 90) {
      tier = 'great'; verdict = 'Strong & click-ready';
      title = 'This thumbnail is in great shape';
      text = 'Technical quality is solid and the visual punch is there. Polish the small details below to squeeze out even more clicks.';
    } else if (finalScore >= 70) {
      tier = 'good'; verdict = 'Good, but not thumb-stopping yet';
      title = 'Solid foundation — make it pop';
      text = 'You have a workable thumbnail. A few design tweaks (contrast, focal point, and text clarity) can noticeably improve CTR.';
    } else if (finalScore >= 45) {
      tier = 'ok'; verdict = 'Needs improvement';
      title = 'Readable, but unlikely to win the click';
      text = 'The thumbnail needs clearer hierarchy and stronger contrast. Fix the priority items first, then apply the design upgrades below.';
    } else {
      tier = 'bad'; verdict = 'Needs a redesign';
      title = 'High risk of being ignored in the feed';
      text = 'Right now the thumbnail is hard to read or technically off. Start with the priority fixes, then rebuild around one bold subject and one short message.';
    }

    panel.className = 'mv-tp__feedback is-' + tier;
    if (verdictEl) verdictEl.textContent = verdict;
    if (titleEl) titleEl.textContent = title;
    if (textEl) textEl.textContent = text;

    setMeter('technical', technical);
    setMeter('readability', readability);
    setMeter('contrast', contrastScore);
    setMeter('composition', composition);

    renderTipList('mv-tp-tips-priority', priority);
    renderTipList('mv-tp-tips-design', design);
    renderTipList('mv-tp-tips-quick', quick);
  }

  function analyzeImage(img) {
    try {
      var c = document.createElement('canvas');
      var w = 160;
      var h = 90;
      c.width = w;
      c.height = h;
      var ctx = c.getContext('2d', { willReadFrequently: true });
      if (!ctx) return null;
      ctx.drawImage(img, 0, 0, w, h);
      var data = ctx.getImageData(0, 0, w, h).data;
      var lums = [];
      var sum = 0;
      var satSum = 0;
      var satSumSq = 0;
      var colorful = 0;
      var darkPixels = 0;
      var brightPixels = 0;
      var total = w * h;
      for (var i = 0; i < data.length; i += 4) {
        var r = data[i], g = data[i + 1], b = data[i + 2];
        var lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        lums.push(lum);
        sum += lum;
        var max = Math.max(r, g, b);
        var min = Math.min(r, g, b);
        var sat = max === 0 ? 0 : (max - min) / max;
        satSum += sat;
        satSumSq += sat * sat;
        colorful += Math.abs(r - g) + Math.abs(g - b) + Math.abs(b - r);
        if (lum < 35) darkPixels++;
        if (lum > 220) brightPixels++;
      }
      var mean = sum / total;
      var variance = 0;
      for (var j = 0; j < lums.length; j++) {
        variance += (lums[j] - mean) * (lums[j] - mean);
      }
      var std = Math.sqrt(variance / total);
      var satMean = satSum / total;
      var satStd = Math.sqrt(Math.max(0, (satSumSq / total) - (satMean * satMean)));

      // edge density / local contrast
      var edge = 0;
      var edgeCount = 0;
      for (var y = 0; y < h; y++) {
        for (var x = 0; x < w; x++) {
          var idx = y * w + x;
          var l = lums[idx];
          if (x + 1 < w) { edge += Math.abs(l - lums[idx + 1]); edgeCount++; }
          if (y + 1 < h) { edge += Math.abs(l - lums[idx + w]); edgeCount++; }
        }
      }
      var edgeAvg = edgeCount ? (edge / edgeCount) : 0;
      // center vs edge brightness (subject isolation hint)
      var centerSum = 0, centerN = 0, borderSum = 0, borderN = 0;
      for (var yy = 0; yy < h; yy++) {
        for (var xx = 0; xx < w; xx++) {
          var li = lums[yy * w + xx];
          var inCenter = xx > w * 0.2 && xx < w * 0.8 && yy > w * 0.15 && yy < h * 0.85;
          if (inCenter) { centerSum += li; centerN++; } else { borderSum += li; borderN++; }
        }
      }
      return {
        std: std,
        edge: edgeAvg,
        mean: mean,
        sat: satMean,
        satStd: satStd,
        colorfulness: colorful / (total * 255 * 3),
        darkRatio: darkPixels / total,
        brightRatio: brightPixels / total,
        centerMean: centerN ? centerSum / centerN : mean,
        borderMean: borderN ? borderSum / borderN : mean
      };
    } catch (e) {
      return null;
    }
  }

  function runChecks() {
    if (!state.dataUrl) {
      resetChecks();
      return;
    }

    var score = 0;

    // Resolution
    var w = state.width;
    var h = state.height;
    if (w === 1280 && h === 720) {
      setCheck('resolution', 'good', w + ' × ' + h + ' px — perfect. This is the recommended YouTube thumbnail size.');
      score += 30;
    } else if (w >= 1280 && h >= 720) {
      setCheck('resolution', 'warn', w + ' × ' + h + ' px — large enough, but 1280×720 is the ideal size. Consider resizing for consistency.');
      score += 24;
    } else if (w >= 640 && h >= 360) {
      setCheck('resolution', 'warn', w + ' × ' + h + ' px — works, but may look soft on larger screens. Recommended: 1280×720.');
      score += 15;
    } else {
      setCheck('resolution', 'bad', w + ' × ' + h + ' px — too small. Use at least 1280×720 to avoid a blurry thumbnail.');
      score += 5;
    }

    // Ratio
    var ratio = w / h;
    var target = 16 / 9;
    var diff = Math.abs(ratio - target);
    var ratioLabel = (Math.round(ratio * 100) / 100).toFixed(2) + ':1';
    if (diff <= 0.02) {
      setCheck('ratio', 'good', ratioLabel + ' — perfect 16:9 ratio.');
      score += 25;
    } else if (diff <= 0.08) {
      setCheck('ratio', 'warn', ratioLabel + ' — close to 16:9, but YouTube may crop it slightly. Best: 16:9 (1280×720).');
      score += 16;
    } else {
      setCheck('ratio', 'bad', ratioLabel + ' — not 16:9. Your thumbnail will be cropped/letterboxed. Use 1280×720.');
      score += 5;
    }

    // File size
    var bytes = state.fileSize;
    if (bytes > 0 && bytes <= 2 * 1024 * 1024) {
      setCheck('filesize', 'good', formatBytes(bytes) + ' — under 2 MB. Great for fast uploads.');
      score += 20;
    } else if (bytes > 2 * 1024 * 1024 && bytes <= 5 * 1024 * 1024) {
      setCheck('filesize', 'warn', formatBytes(bytes) + ' — a bit heavy. YouTube accepts it, but under 2 MB is recommended.');
      score += 12;
    } else if (bytes > 5 * 1024 * 1024) {
      setCheck('filesize', 'bad', formatBytes(bytes) + ' — too large. Compress it to under 2 MB (YouTube limit is 2 MB for uploads).');
      score += 4;
    } else {
      setCheck('filesize', 'idle', 'File size unavailable.');
      score += 10;
    }

    // Contrast / readability
    var c = state.analysis;
    if (c) {
      var std = c.std;
      var edge = c.edge;
      if (std >= 55 && edge >= 12) {
        setCheck('contrast', 'good', 'High visual contrast (detail ' + Math.round(std) + '). Text and subjects should stand out well at small sizes.');
        score += 25;
      } else if (std >= 35 && edge >= 7) {
        setCheck('contrast', 'warn', 'Moderate contrast (detail ' + Math.round(std) + '). Consider stronger subject/background separation or bolder text.');
        score += 15;
      } else {
        setCheck('contrast', 'bad', 'Low contrast (detail ' + Math.round(std) + '). The thumbnail may look flat or hard to read when small. Boost contrast and simplify.');
        score += 6;
      }
    } else {
      setCheck('contrast', 'warn', 'Could not analyze contrast. Make sure key text and subject are clearly visible.');
      score += 10;
    }

    var finalScore = Math.max(0, Math.min(100, score));
    renderFeedback(finalScore, { w: w, h: h, ratio: ratio, ratioLabel: ratioLabel, diff: diff, bytes: bytes, analysis: c });
    scoreNum.textContent = String(finalScore);
    var scoreBox = document.getElementById('mv-tp-score');
    var scoreLabel = scoreBox ? scoreBox.querySelector('.mv-tp__score-label') : null;
    if (scoreBox) {
      scoreBox.classList.remove('is-great', 'is-good', 'is-ok', 'is-bad');
      var tier = finalScore >= 90 ? 'great' : (finalScore >= 70 ? 'good' : (finalScore >= 45 ? 'ok' : 'bad'));
      scoreBox.classList.add('is-' + tier);
      if (scoreLabel) {
        scoreLabel.textContent = finalScore >= 90 ? 'excellent' : (finalScore >= 70 ? 'good' : (finalScore >= 45 ? 'needs work' : 'poor'));
      }
    }
  }

  var fileMeta = document.getElementById('mv-tp-file-meta');
  var fileNameEl = document.getElementById('mv-tp-file-name');
  var errorEl = document.getElementById('mv-tp-error');
  var copyBtn = document.getElementById('mv-tp-copy-link');
  var shareBtn = document.getElementById('mv-tp-share');
  var copyFeedback = document.getElementById('mv-tp-copy-feedback');

  function showError(msg) {
    if (!errorEl) return;
    errorEl.textContent = msg;
    errorEl.classList.toggle('is-visible', !!msg);
  }

  function updateFileMeta() {
    if (!fileMeta) return;
    if (state.dataUrl && state.name) {
      fileNameEl.textContent = state.name + (state.fileSize ? ' (' + formatBytes(state.fileSize) + ')' : '');
      fileMeta.classList.add('is-visible');
    } else {
      fileNameEl.textContent = '';
      fileMeta.classList.remove('is-visible');
    }
  }

  var scanEl = document.getElementById('mv-tp-scan');
  var scanText = document.getElementById('mv-tp-scan-text');
  var scanPct = document.getElementById('mv-tp-scan-pct');
  var scanFill = document.getElementById('mv-tp-scan-fill');
  var scanToken = 0;

  function setScanUI(pct, text) {
    if (scanPct) scanPct.textContent = Math.max(0, Math.min(100, Math.round(pct))) + '%';
    if (scanFill) scanFill.style.width = Math.max(0, Math.min(100, pct)) + '%';
    if (scanText && text) scanText.textContent = text;
  }

  function showScan(active) {
    if (!scanEl) return;
    scanEl.classList.toggle('is-active', !!active);
    root.classList.toggle('is-scanning', !!active);
  }

  function finishScan(token) {
    if (token !== scanToken) return;
    setScanUI(100, 'Analysis complete');
    setTimeout(function () {
      if (token !== scanToken) return;
      showScan(false);
      runChecks();
    }, 260);
  }

  function startScan(token) {
    showScan(true);
    setScanUI(0, 'Loading thumbnail...');
    var start = null;
    var duration = 1700;
    var phases = [
      [0, 'Loading thumbnail...'],
      [18, 'Scanning composition...'],
      [38, 'Checking safe zone & size...'],
      [62, 'Analyzing contrast & colors...'],
      [82, 'Generating feedback...']
    ];
    function step(ts) {
      if (token !== scanToken) return;
      if (!start) start = ts;
      var elapsed = ts - start;
      var p = Math.min(100, (elapsed / duration) * 100);
      var label = phases[0][1];
      for (var i = 0; i < phases.length; i++) {
        if (p >= phases[i][0]) label = phases[i][1];
      }
      setScanUI(p, label);
      if (p < 100) {
        requestAnimationFrame(step);
      } else {
        finishScan(token);
      }
    }
    requestAnimationFrame(step);
  }

  function loadImageFromFile(file) {
    if (!file) return;
    showError('');
    var okType = /^image\/(png|jpeg|webp|jpg)$/i.test(file.type) || /\.(png|jpe?g|webp)$/i.test(file.name || '');
    if (!okType) {
      showError('Unsupported file type. Please upload a PNG, JPG, or WebP image.');
      return;
    }
    var maxBytes = 10 * 1024 * 1024;
    if (file.size && file.size > maxBytes) {
      showError('This file is larger than 10 MB. Please use a smaller image (recommended under 2 MB).');
      return;
    }

    if (state.objectUrl) {
      URL.revokeObjectURL(state.objectUrl);
      state.objectUrl = null;
    }

    var token = ++scanToken;
    var url = URL.createObjectURL(file);
    state.objectUrl = url;
    // reset previous analysis while scanning
    state.analysis = null;
    state.width = 0; state.height = 0; state.fileSize = file.size; state.name = file.name; state.dataUrl = '';
    resetChecks();
    updateFileMeta();
    showScan(true);
    setScanUI(2, 'Loading thumbnail...');

    var img = new Image();
    img.onload = function () {
      if (token !== scanToken) return;
      state.dataUrl = url;
      state.name = file.name;
      state.width = img.naturalWidth;
      state.height = img.naturalHeight;
      state.fileSize = file.size;
      state.analysis = analyzeImage(img);

      thumbImg.src = url;
      thumbImg.classList.add('is-loaded');
      thumbEmpty.classList.add('is-hidden');
      updateFileMeta();
      showError('');
      // start the visible analysis scan
      startScan(token);
    };
    img.onerror = function () {
      if (token !== scanToken) return;
      showScan(false);
      showError('Could not load that image. Please try another file.');
      URL.revokeObjectURL(url);
      state.objectUrl = null;
      state.name = '';
      state.fileSize = 0;
      updateFileMeta();
      resetChecks();
    };
    img.src = url;
  }

  function clearImage() {
    scanToken++;
    showScan(false);
    setScanUI(0, 'Analyzing thumbnail...');
    if (state.objectUrl) {
      URL.revokeObjectURL(state.objectUrl);
    }
    state.dataUrl = '';
    state.name = '';
    state.width = 0;
    state.height = 0;
    state.fileSize = 0;
    state.objectUrl = null;
    state.analysis = null;
    thumbImg.removeAttribute('src');
    thumbImg.classList.remove('is-loaded');
    thumbEmpty.classList.remove('is-hidden');
    fileInput.value = '';
    showError('');
    updateFileMeta();
    resetChecks();
  }

  function drawSample() {
    var c = document.createElement('canvas');
    c.width = 1280;
    c.height = 720;
    var ctx = c.getContext('2d');

    // background
    var g = ctx.createLinearGradient(0, 0, 1280, 720);
    g.addColorStop(0, '#1a1030');
    g.addColorStop(0.5, '#0f1320');
    g.addColorStop(1, '#24103a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1280, 720);

    // glow
    var glow = ctx.createRadialGradient(980, 260, 40, 980, 260, 420);
    glow.addColorStop(0, 'rgba(168,85,247,0.75)');
    glow.addColorStop(1, 'rgba(168,85,247,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1280, 720);

    var glow2 = ctx.createRadialGradient(260, 520, 20, 260, 520, 360);
    glow2.addColorStop(0, 'rgba(192,132,252,0.35)');
    glow2.addColorStop(1, 'rgba(192,132,252,0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, 1280, 720);

    // faux subject block
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    roundRect(ctx, 760, 120, 390, 480, 28);
    ctx.fill();
    ctx.strokeStyle = 'rgba(216,180,254,0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // play icon
    ctx.fillStyle = 'rgba(216,180,254,0.18)';
    ctx.beginPath();
    ctx.arc(955, 360, 82, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e9d5ff';
    ctx.beginPath();
    ctx.moveTo(930, 320);
    ctx.lineTo(995, 360);
    ctx.lineTo(930, 400);
    ctx.closePath();
    ctx.fill();

    // small label
    ctx.fillStyle = '#d8b4fe';
    ctx.font = 'bold 34px Inter, Arial, sans-serif';
    ctx.fillStyle = '#d8b4fe';
  ctx.font = 'bold 34px Inter, Arial, sans-serif';
  ctx.fillText('PREVIEW', 100, 150);

    // main text
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 96px Inter, Arial, sans-serif';
    ctx.fillText('VIRAL', 100, 300);
    ctx.fillText('THUMBNAILS', 100, 410);

    // accent line
    ctx.fillStyle = '#a855f7';
    roundRect(ctx, 100, 450, 320, 16, 8);
    ctx.fill();

    // sub text
    ctx.fillStyle = '#d7dbea';
    ctx.font = '600 36px Inter, Arial, sans-serif';
    ctx.fillText('Make them click in 1 second', 100, 525);

    c.toBlob(function (blob) {
      if (!blob) return;
      var file = new File([blob], 'sample-thumbnail.png', { type: 'image/png' });
      loadImageFromFile(file);
    }, 'image/png');
  }

  function roundRect(ctx, x, y, w, h, r) {
    var rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function getActiveMode() {
    var checked = root.querySelector('input[name="mv-tp-mode"]:checked');
    return checked ? checked.value : 'home';
  }

  function downloadPreview() {
    if (!state.dataUrl) {
      window.alert('Upload a thumbnail first, then download the preview.');
      return;
    }

    var mode = getActiveMode();
    var img = new Image();
    img.onload = function () {
      var W = 1280;
      var H = 720;
      var c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      var ctx = c.getContext('2d');

      // bg
      ctx.fillStyle = '#0f0f0f';
      ctx.fillRect(0, 0, W, H);

      var layout = getLayout(mode);
      // draw thumb
      drawCover(ctx, img, layout.tx, layout.ty, layout.tw, layout.th);

      // safe overlay
      if (safeToggle.checked) {
        var safePadX = layout.tw * 0.065;
        var safePadTop = layout.th * 0.055;
        var safePadBottom = layout.th * 0.10;
        ctx.save();
        ctx.strokeStyle = 'rgba(216,180,254,0.95)';
        ctx.lineWidth = Math.max(2, layout.tw * 0.004);
        ctx.setLineDash([10, 8]);
        ctx.strokeRect(layout.tx + safePadX, layout.ty + safePadTop, layout.tw - safePadX * 2, layout.th - safePadTop - safePadBottom);
        ctx.setLineDash([]);
        ctx.fillStyle = '#d8b4fe';
        var tagW = 110;
        var tagH = 28;
        ctx.fillRect(layout.tx + safePadX + 10, layout.ty + safePadTop + 10, tagW, tagH);
        ctx.fillStyle = '#1a1025';
        ctx.font = 'bold 14px Inter, Arial, sans-serif';
        ctx.fillText('SAFE ZONE', layout.tx + safePadX + 18, layout.ty + safePadTop + 29);
        ctx.restore();
      }

      // duration
      if (timestampToggle.checked) {
        var dur = durationInput.value.trim() || '0:00';
        ctx.font = 'bold 22px Inter, Arial, sans-serif';
        var dw = ctx.measureText(dur).width + 18;
        var dh = 34;
        var dx = layout.tx + layout.tw - dw - 14;
        var dy = layout.ty + layout.th - dh - 14;
        ctx.fillStyle = 'rgba(0,0,0,0.85)';
        roundRect(ctx, dx, dy, dw, dh, 6);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillText(dur, dx + 9, dy + 23);
      }

      // meta text
      ctx.fillStyle = '#f1f1f1';
      ctx.font = 'bold ' + layout.titleSize + 'px Inter, Arial, sans-serif';
      wrapText(ctx, titleInput.value.trim() || 'Your video title goes here', layout.mx, layout.my, layout.mw, layout.titleLine, 2);

      ctx.fillStyle = '#aaaaaa';
      ctx.font = '500 ' + layout.subSize + 'px Inter, Arial, sans-serif';
      ctx.fillText(channelInput.value.trim() || 'Your Channel', layout.mx, layout.my2);
      ctx.fillText(metaInput.value.trim() || '0 views • just now', layout.mx, layout.my3);

      // branding
      ctx.fillStyle = 'rgba(216,180,254,0.9)';
      ctx.font = '700 18px Inter, Arial, sans-serif';
      ctx.fillText('YouTube Thumbnail Preview', 30, H - 26);

      // mode label
      ctx.fillStyle = '#888888';
      ctx.font = '500 16px Inter, Arial, sans-serif';
      ctx.fillText(modeLabels[mode] || '', 30, 38);

      var a = document.createElement('a');
      a.download = 'thumbnail-preview-' + mode + '.png';
      a.href = c.toDataURL('image/png');
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    };
    img.src = state.dataUrl;
  }

  function getLayout(mode) {
    if (mode === 'search') {
      return { tx: 60, ty: 120, tw: 560, th: 315, mx: 650, my: 160, mw: 560, titleSize: 34, titleLine: 44, subSize: 22, my2: 260, my3: 295 };
    }
    if (mode === 'sidebar') {
      return { tx: 280, ty: 160, tw: 420, th: 236, mx: 730, my: 185, mw: 480, titleSize: 28, titleLine: 38, subSize: 20, my2: 270, my3: 300 };
    }
    if (mode === 'mobile') {
      return { tx: 250, ty: 90, tw: 780, th: 439, mx: 250, my: 575, mw: 780, titleSize: 34, titleLine: 44, subSize: 22, my2: 640, my3: 672 };
    }
    // home
    return { tx: 220, ty: 90, tw: 840, th: 472, mx: 220, my: 610, mw: 840, titleSize: 36, titleLine: 46, subSize: 22, my2: 665, my3: 695 };
  }

  function drawCover(ctx, img, x, y, w, h) {
    var ir = img.naturalWidth / img.naturalHeight;
    var r = w / h;
    var sx, sy, sw, sh;
    if (ir > r) {
      sh = img.naturalHeight;
      sw = sh * r;
      sx = (img.naturalWidth - sw) / 2;
      sy = 0;
    } else {
      sw = img.naturalWidth;
      sh = sw / r;
      sx = 0;
      sy = (img.naturalHeight - sh) / 2;
    }
    ctx.save();
    roundRect(ctx, x, y, w, h, 14);
    ctx.clip();
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    roundRect(ctx, x, y, w, h, 14);
    ctx.stroke();
    ctx.restore();
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    var words = text.split(/\s+/);
    var line = '';
    var lines = 0;
    for (var n = 0; n < words.length; n++) {
      var testLine = line ? line + ' ' + words[n] : words[n];
      var metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && n > 0) {
        lines++;
        if (lines >= maxLines) {
          ctx.fillText(trimToWidth(ctx, line, maxWidth), x, y);
          return;
        }
        ctx.fillText(line, x, y);
        line = words[n];
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (lines < maxLines) {
      ctx.fillText(line, x, y);
    }
  }

  function trimToWidth(ctx, text, maxWidth) {
    var t = text;
    while (t.length > 0 && ctx.measureText(t + '…').width > maxWidth) {
      t = t.slice(0, -1);
    }
    return t + '…';
  }

  // Events
  fileInput.addEventListener('change', function (e) {
    var file = e.target.files && e.target.files[0];
    if (file) loadImageFromFile(file);
  });

  ['dragenter', 'dragover'].forEach(function (evt) {
    drop.addEventListener(evt, function (e) {
      e.preventDefault();
      drop.classList.add('is-dragover');
    });
  });
  ['dragleave', 'drop'].forEach(function (evt) {
    drop.addEventListener(evt, function (e) {
      e.preventDefault();
      drop.classList.remove('is-dragover');
    });
  });
  drop.addEventListener('drop', function (e) {
    var file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) loadImageFromFile(file);
  });

  sampleBtn.addEventListener('click', drawSample);
  clearBtn.addEventListener('click', clearImage);

  [titleInput, channelInput, metaInput, durationInput].forEach(function (inp) {
    inp.addEventListener('input', syncMeta);
  });

  safeToggle.addEventListener('change', syncToggles);
  timestampToggle.addEventListener('change', syncToggles);

  root.querySelectorAll('input[name="mv-tp-mode"]').forEach(function (r) {
    r.addEventListener('change', function () { setMode(r.value); });
  });

  downloadBtn.addEventListener('click', downloadPreview);

  var removeBtn = document.getElementById('mv-tp-remove-file');
  if (removeBtn) removeBtn.addEventListener('click', clearImage);

  // keyboard activation for drop label
  drop.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fileInput.click();
    }
  });

  function getShareUrl() {
    var u = root.getAttribute('data-page-url') || window.location.href;
    return u;
  }

  function showCopyFeedback(msg) {
    if (!copyFeedback) return;
    copyFeedback.textContent = msg;
    copyFeedback.classList.add('is-visible');
    setTimeout(function(){ copyFeedback.classList.remove('is-visible'); }, 1800);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async function () {
      var url = getShareUrl();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
        } else {
          var ta = document.createElement('textarea');
          ta.value = url; ta.style.position='fixed'; ta.style.left='-9999px';
          document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
        }
        showCopyFeedback('Link copied!');
      } catch (e) {
        showCopyFeedback('Copy failed — please copy the URL manually.');
      }
    });
  }

  // Init
  syncMeta();
  syncToggles();
  setMode('home');
  resetChecks();
  updateFileMeta();
})();
