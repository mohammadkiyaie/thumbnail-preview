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
    contrast: null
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
  }

  function analyzeContrast(img) {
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
      for (var i = 0; i < data.length; i += 4) {
        var lum = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
        lums.push(lum);
        sum += lum;
      }
      var mean = sum / lums.length;
      var variance = 0;
      for (var j = 0; j < lums.length; j++) {
        variance += (lums[j] - mean) * (lums[j] - mean);
      }
      var std = Math.sqrt(variance / lums.length);

      // edge density / local contrast
      var edge = 0;
      var edgeCount = 0;
      for (var y = 0; y < h; y++) {
        for (var x = 0; x < w; x++) {
          var idx = y * w + x;
          var l = lums[idx];
          if (x + 1 < w) {
            edge += Math.abs(l - lums[idx + 1]);
            edgeCount++;
          }
          if (y + 1 < h) {
            edge += Math.abs(l - lums[idx + w]);
            edgeCount++;
          }
        }
      }
      var edgeAvg = edge / edgeCount;
      return { std: std, edge: edgeAvg, mean: mean };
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

    // Contrast
    var c = state.contrast;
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

    scoreNum.textContent = String(Math.max(0, Math.min(100, score)));
  }

  function loadImageFromFile(file) {
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
      window.alert('Please upload a PNG, JPG, or WebP image.');
      return;
    }

    if (state.objectUrl) {
      URL.revokeObjectURL(state.objectUrl);
      state.objectUrl = null;
    }

    var url = URL.createObjectURL(file);
    state.objectUrl = url;
    var img = new Image();
    img.onload = function () {
      state.dataUrl = url;
      state.name = file.name;
      state.width = img.naturalWidth;
      state.height = img.naturalHeight;
      state.fileSize = file.size;
      state.contrast = analyzeContrast(img);

      thumbImg.src = url;
      thumbImg.classList.add('is-loaded');
      thumbEmpty.classList.add('is-hidden');
      runChecks();
    };
    img.onerror = function () {
      window.alert('Could not load that image. Please try another file.');
    };
    img.src = url;
  }

  function clearImage() {
    if (state.objectUrl) {
      URL.revokeObjectURL(state.objectUrl);
    }
    state.dataUrl = '';
    state.name = '';
    state.width = 0;
    state.height = 0;
    state.fileSize = 0;
    state.objectUrl = null;
    state.contrast = null;
    thumbImg.removeAttribute('src');
    thumbImg.classList.remove('is-loaded');
    thumbEmpty.classList.remove('is-hidden');
    fileInput.value = '';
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
    ctx.fillText('MEROVIEE', 100, 150);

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
      ctx.fillText('Preview by meroviee.com', 30, H - 26);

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

  // Init
  syncMeta();
  syncToggles();
  setMode('home');
  resetChecks();
})();
