<?php
if (!defined('ABSPATH')) {
    exit;
}
$mv_page_url = esc_url(get_permalink());
?>
<div class="mv-tp" id="mv-tp-root" data-cta-url="<?php echo esc_url($atts['cta_url']); ?>" data-cta-label="<?php echo esc_attr($atts['cta_label']); ?>" data-cta-secondary-url="<?php echo esc_url($atts['cta_secondary_url']); ?>" data-cta-secondary-label="<?php echo esc_attr($atts['cta_secondary_label']); ?>" data-page-url="<?php echo $mv_page_url; ?>">
  <div class="mv-tp__bg" aria-hidden="true"></div>

  <div class="mv-tp__header">
    <p class="mv-tp__eyebrow">Free Creator Tool by Meroviee</p>
    <h1 class="mv-tp__title">YouTube Thumbnail <span class="mv-tp__accent">Safe-Zone</span> &amp; Preview</h1>
    <p class="mv-tp__sub">Upload your thumbnail and instantly see how it looks across YouTube. Check safe zones, size, and readability before you publish &mdash; 100% free, right in your browser.</p>
    <div class="mv-tp__trust">
      <span class="mv-tp__trust-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 4.5 6v5c0 4.5 3.2 7.4 7.5 9 4.3-1.6 7.5-4.5 7.5-9V6L12 3Z" stroke="currentColor" stroke-width="1.6"/><path d="m9 12 2 2 4-5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>No upload to server</span>
      <span class="mv-tp__trust-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 3 4 14h7l-1 7 9-11h-7l1-7Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>Instant results</span>
      <span class="mv-tp__trust-item"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>4 preview modes</span>
    </div>
  </div>

  <div class="mv-tp__app" id="mv-tp-tool">
    <div class="mv-tp__panel mv-tp__panel--controls">
      <div class="mv-tp__card">
        <div class="mv-tp__card-head">
          <span class="mv-tp__step">1</span>
          <h2 class="mv-tp__card-title">Upload thumbnail</h2>
        </div>

        <label class="mv-tp__drop" id="mv-tp-drop" for="mv-tp-file" tabindex="0">
          <input type="file" id="mv-tp-file" accept="image/png,image/jpeg,image/webp" class="mv-tp__file" aria-label="Upload thumbnail image" />
          <div class="mv-tp__drop-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 16V4m0 0 4 4m-4-4-4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 20h16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
          </div>
          <div class="mv-tp__drop-text">
            <span class="mv-tp__drop-main"><strong>Click to upload</strong> or drag &amp; drop</span>
            <span class="mv-tp__drop-sub">PNG, JPG or WebP &bull; Recommended 1280&times;720 &bull; Max 10 MB</span>
          </div>
        </label>

        <p class="mv-tp__error" id="mv-tp-error" role="alert" aria-live="polite"></p>

        <div class="mv-tp__file-meta" id="mv-tp-file-meta">
          <div class="mv-tp__file-meta-left">
            <span class="mv-tp__file-dot" aria-hidden="true"></span>
            <span class="mv-tp__file-name" id="mv-tp-file-name"></span>
          </div>
          <button type="button" class="mv-tp__link-btn" id="mv-tp-remove-file">Remove</button>
        </div>

        <div class="mv-tp__row mv-tp__row--actions">
          <button type="button" class="mv-tp__btn mv-tp__btn--ghost" id="mv-tp-sample">Use sample</button>
          <button type="button" class="mv-tp__btn mv-tp__btn--ghost" id="mv-tp-clear">Clear</button>
        </div>
        <p class="mv-tp__privacy-note"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 4.5 6v5c0 4.5 3.2 7.4 7.5 9 4.3-1.6 7.5-4.5 7.5-9V6L12 3Z" stroke="currentColor" stroke-width="1.6"/></svg>Your image stays on your device. Nothing is uploaded.</p>
      </div>

      <div class="mv-tp__card">
        <div class="mv-tp__card-head">
          <span class="mv-tp__step">2</span>
          <h2 class="mv-tp__card-title">Preview settings</h2>
        </div>

        <div class="mv-tp__field">
          <label class="mv-tp__label" for="mv-tp-title">Video title (for preview)</label>
          <input type="text" id="mv-tp-title" class="mv-tp__input" maxlength="90" value="How I Edit Viral Videos in 10 Minutes (Full Workflow)" />
        </div>

        <div class="mv-tp__field">
          <label class="mv-tp__label" for="mv-tp-channel">Channel name</label>
          <input type="text" id="mv-tp-channel" class="mv-tp__input" maxlength="40" value="Your Channel" />
        </div>

        <div class="mv-tp__field mv-tp__field--split">
          <div>
            <label class="mv-tp__label" for="mv-tp-meta">Views / time</label>
            <input type="text" id="mv-tp-meta" class="mv-tp__input" maxlength="40" value="245K views • 2 days ago" />
          </div>
          <div>
            <label class="mv-tp__label" for="mv-tp-duration">Duration</label>
            <input type="text" id="mv-tp-duration" class="mv-tp__input" maxlength="10" value="12:48" />
          </div>
        </div>

        <div class="mv-tp__field">
          <span class="mv-tp__label" id="mv-tp-mode-label">Preview mode</span>
          <div class="mv-tp__modes" role="radiogroup" aria-labelledby="mv-tp-mode-label">
            <label class="mv-tp__mode"><input type="radio" name="mv-tp-mode" value="home" checked /><span>Home</span></label>
            <label class="mv-tp__mode"><input type="radio" name="mv-tp-mode" value="search" /><span>Search</span></label>
            <label class="mv-tp__mode"><input type="radio" name="mv-tp-mode" value="sidebar" /><span>Sidebar</span></label>
            <label class="mv-tp__mode"><input type="radio" name="mv-tp-mode" value="mobile" /><span>Mobile</span></label>
          </div>
        </div>

        <div class="mv-tp__toggles">
          <label class="mv-tp__toggle"><input type="checkbox" id="mv-tp-safe" checked /><span class="mv-tp__toggle-ui" aria-hidden="true"></span><span class="mv-tp__toggle-label">Show safe zone overlay</span></label>
          <label class="mv-tp__toggle"><input type="checkbox" id="mv-tp-timestamp" checked /><span class="mv-tp__toggle-ui" aria-hidden="true"></span><span class="mv-tp__toggle-label">Show duration badge</span></label>
        </div>
      </div>

      <div class="mv-tp__card mv-tp__card--cta">
        <p class="mv-tp__eyebrow mv-tp__eyebrow--small">For YouTube Creators</p>
        <p class="mv-tp__cta-kicker">Make thumbnails people actually click</p>
        <p class="mv-tp__cta-text">Master YouTube gives you ready-made thumbnail backgrounds, styles, and overlays &mdash; so you can build a scroll-stopping thumbnail in minutes, not hours.</p>
        <ul class="mv-tp__cta-list">
          <li><span class="mv-tp__cta-list-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4 10-9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>60GB+ thumbnail backgrounds, styles &amp; overlays</span></li>
          <li><span class="mv-tp__cta-list-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4 10-9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>Built for Photoshop &amp; pro editing workflows</span></li>
          <li><span class="mv-tp__cta-list-icon" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="m5 12 4 4 10-9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>One-time purchase &bull; lifetime access</span></li>
        </ul>
        <a class="mv-tp__btn mv-tp__btn--primary mv-tp__btn--full" href="<?php echo esc_url($atts['cta_url']); ?>" target="_blank" rel="noopener">
          <?php echo esc_html($atts['cta_label']); ?>
        </a>
        <p class="mv-tp__cta-trust">Instant delivery &bull; Royalty-free &bull; Works for client work</p>
        <a class="mv-tp__cta-link" href="<?php echo esc_url($atts['cta_secondary_url']); ?>" target="_blank" rel="noopener"><?php echo esc_html($atts['cta_secondary_label']); ?></a>
      </div>
    </div>

    <div class="mv-tp__panel mv-tp__panel--preview">
      <div class="mv-tp__card mv-tp__card--preview">
        <div class="mv-tp__preview-top">
          <div>
            <p class="mv-tp__preview-label">Live preview</p>
            <p class="mv-tp__preview-mode-name" id="mv-tp-mode-name">YouTube Home feed</p>
          </div>
          <div class="mv-tp__preview-actions">
            <button type="button" class="mv-tp__btn mv-tp__btn--ghost mv-tp__btn--small" id="mv-tp-copy-link" aria-label="Copy page link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7.07 0l3.54-3.54a5 5 0 0 0-7.07-7.07l-2.03 2.02" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M14 10a5 5 0 0 0-7.07 0l-3.54 3.54a5 5 0 1 0 7.07 7.07l2.02-2.02" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
              <span class="mv-tp__btn-text">Copy link</span>
            </button>
            <button type="button" class="mv-tp__btn mv-tp__btn--ghost mv-tp__btn--small" id="mv-tp-download">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span class="mv-tp__btn-text">Download preview</span>
            </button>
          </div>
        </div>
        <p class="mv-tp__copy-feedback" id="mv-tp-copy-feedback" aria-live="polite"></p>

        <div class="mv-tp__stage-wrap">
          <div class="mv-tp__stage mv-tp__stage--home" id="mv-tp-stage">
            <div class="mv-tp__yt-card" id="mv-tp-yt-card">
              <div class="mv-tp__thumb-wrap">
                <div class="mv-tp__thumb" id="mv-tp-thumb">
                  <img id="mv-tp-thumb-img" alt="Thumbnail preview" class="mv-tp__thumb-img" />
                  <div class="mv-tp__thumb-empty" id="mv-tp-thumb-empty">
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 16l4.586-4.586a2 2 0 0 1 2.828 0L16 16m-2-2 1.586-1.586a2 2 0 0 1 2.828 0L20 14m-6-6h.01M6 20h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    <span>Your thumbnail will appear here</span>
                  </div>
                  <div class="mv-tp__scan" id="mv-tp-scan" aria-hidden="true">
                    <div class="mv-tp__scan-bar"></div>
                    <div class="mv-tp__scan-grid"></div>
                    <div class="mv-tp__scan-vignette"></div>
                    <div class="mv-tp__scan-hud">
                      <div class="mv-tp__scan-status"><span class="mv-tp__scan-dot"></span><span id="mv-tp-scan-text">Analyzing thumbnail...</span></div>
                      <div class="mv-tp__scan-pct" id="mv-tp-scan-pct">0%</div>
                    </div>
                    <div class="mv-tp__scan-track"><div class="mv-tp__scan-fill" id="mv-tp-scan-fill"></div></div>
                  </div>
                  <div class="mv-tp__safe" id="mv-tp-safe-overlay" aria-hidden="true">
                    <div class="mv-tp__safe-frame">
                      <span class="mv-tp__safe-tag">SAFE ZONE</span>
                      <span class="mv-tp__safe-note mv-tp__safe-note--br">timestamp area</span>
                    </div>
                  </div>
                  <span class="mv-tp__duration" id="mv-tp-duration-badge">12:48</span>
                </div>
              </div>
              <div class="mv-tp__meta">
                <div class="mv-tp__avatar" aria-hidden="true"><span id="mv-tp-avatar-letter">Y</span></div>
                <div class="mv-tp__meta-text">
                  <p class="mv-tp__video-title" id="mv-tp-title-out">How I Edit Viral Videos in 10 Minutes (Full Workflow)</p>
                  <p class="mv-tp__video-channel" id="mv-tp-channel-out">Your Channel</p>
                  <p class="mv-tp__video-stats" id="mv-tp-meta-out">245K views • 2 days ago</p>
                </div>
                <div class="mv-tp__dots" aria-hidden="true"><span></span><span></span><span></span></div>
              </div>
            </div>
          </div>
          <p class="mv-tp__stage-hint" id="mv-tp-stage-hint">Tip: keep faces and key text inside the safe zone. The bottom-right corner is covered by the duration badge.</p>
        </div>
      </div>

      <div class="mv-tp__card">
        <div class="mv-tp__preview-top mv-tp__preview-top--checks">
          <div>
            <p class="mv-tp__preview-label">Thumbnail check</p>
            <p class="mv-tp__preview-mode-name">Quality &amp; safety report</p>
          </div>
          <div class="mv-tp__score" id="mv-tp-score" aria-live="polite">
            <span class="mv-tp__score-num" id="mv-tp-score-num">—</span>
            <span class="mv-tp__score-label">score</span>
          </div>
        </div>

        <div class="mv-tp__checks" id="mv-tp-checks">
          <div class="mv-tp__check" data-check="resolution">
            <span class="mv-tp__check-icon" aria-hidden="true"></span>
            <div class="mv-tp__check-body">
              <p class="mv-tp__check-name">Resolution</p>
              <p class="mv-tp__check-detail" id="mv-tp-check-resolution">Upload a thumbnail to see details.</p>
            </div>
            <span class="mv-tp__badge mv-tp__badge--idle" id="mv-tp-badge-resolution">Waiting</span>
          </div>
          <div class="mv-tp__check" data-check="ratio">
            <span class="mv-tp__check-icon" aria-hidden="true"></span>
            <div class="mv-tp__check-body">
              <p class="mv-tp__check-name">Aspect ratio (16:9)</p>
              <p class="mv-tp__check-detail" id="mv-tp-check-ratio">Recommended: 1280×720 (16:9).</p>
            </div>
            <span class="mv-tp__badge mv-tp__badge--idle" id="mv-tp-badge-ratio">Waiting</span>
          </div>
          <div class="mv-tp__check" data-check="filesize">
            <span class="mv-tp__check-icon" aria-hidden="true"></span>
            <div class="mv-tp__check-body">
              <p class="mv-tp__check-name">File size</p>
              <p class="mv-tp__check-detail" id="mv-tp-check-filesize">Keep under 2 MB for fast uploads.</p>
            </div>
            <span class="mv-tp__badge mv-tp__badge--idle" id="mv-tp-badge-filesize">Waiting</span>
          </div>
          <div class="mv-tp__check" data-check="contrast">
            <span class="mv-tp__check-icon" aria-hidden="true"></span>
            <div class="mv-tp__check-body">
              <p class="mv-tp__check-name">Contrast / readability</p>
              <p class="mv-tp__check-detail" id="mv-tp-check-contrast">We estimate how readable your thumbnail is at small sizes.</p>
            </div>
            <span class="mv-tp__badge mv-tp__badge--idle" id="mv-tp-badge-contrast">Waiting</span>
          </div>
        </div>
        <p class="mv-tp__disclaimer">Checks run locally in your browser. Nothing is uploaded to our servers.</p>

        <div class="mv-tp__feedback" id="mv-tp-feedback" aria-live="polite">
          <div class="mv-tp__feedback-head">
            <div class="mv-tp__feedback-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 3l2.9 5.88 6.5.94-4.7 4.58 1.1 6.47L12 17.9 6.2 20.87l1.1-6.47L2.6 9.82l6.5-.94L12 3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>
            </div>
            <div>
              <p class="mv-tp__feedback-label">Pro thumbnail feedback</p>
              <p class="mv-tp__feedback-verdict" id="mv-tp-feedback-verdict">Waiting for thumbnail</p>
            </div>
          </div>
          <p class="mv-tp__feedback-title" id="mv-tp-feedback-title">Upload a thumbnail to get feedback</p>
          <p class="mv-tp__feedback-text" id="mv-tp-feedback-text">We&rsquo;ll analyze your thumbnail like a designer: clarity, contrast, composition, and click-worthiness &mdash; with practical fixes.</p>

          <div class="mv-tp__meter-grid" id="mv-tp-meter-grid">
            <div class="mv-tp__meter" data-meter="technical">
              <div class="mv-tp__meter-top"><span class="mv-tp__meter-label">Technical</span><span class="mv-tp__meter-val" id="mv-tp-meter-technical">—</span></div>
              <div class="mv-tp__meter-track"><div class="mv-tp__meter-fill" id="mv-tp-meter-fill-technical" style="width:0%"></div></div>
            </div>
            <div class="mv-tp__meter" data-meter="readability">
              <div class="mv-tp__meter-top"><span class="mv-tp__meter-label">Readability</span><span class="mv-tp__meter-val" id="mv-tp-meter-readability">—</span></div>
              <div class="mv-tp__meter-track"><div class="mv-tp__meter-fill" id="mv-tp-meter-fill-readability" style="width:0%"></div></div>
            </div>
            <div class="mv-tp__meter" data-meter="contrast">
              <div class="mv-tp__meter-top"><span class="mv-tp__meter-label">Contrast &amp; color</span><span class="mv-tp__meter-val" id="mv-tp-meter-contrast">—</span></div>
              <div class="mv-tp__meter-track"><div class="mv-tp__meter-fill" id="mv-tp-meter-fill-contrast" style="width:0%"></div></div>
            </div>
            <div class="mv-tp__meter" data-meter="composition">
              <div class="mv-tp__meter-top"><span class="mv-tp__meter-label">Composition</span><span class="mv-tp__meter-val" id="mv-tp-meter-composition">—</span></div>
              <div class="mv-tp__meter-track"><div class="mv-tp__meter-fill" id="mv-tp-meter-fill-composition" style="width:0%"></div></div>
            </div>
          </div>

          <div class="mv-tp__advice">
            <div class="mv-tp__advice-block">
              <p class="mv-tp__advice-head"><span class="mv-tp__advice-dot mv-tp__advice-dot--priority"></span>Priority fixes</p>
              <ul class="mv-tp__feedback-tips" id="mv-tp-tips-priority"></ul>
            </div>
            <div class="mv-tp__advice-block">
              <p class="mv-tp__advice-head"><span class="mv-tp__advice-dot mv-tp__advice-dot--design"></span>Design upgrades</p>
              <ul class="mv-tp__feedback-tips" id="mv-tp-tips-design"></ul>
            </div>
            <div class="mv-tp__advice-block">
              <p class="mv-tp__advice-head"><span class="mv-tp__advice-dot mv-tp__advice-dot--quick"></span>Quick wins</p>
              <ul class="mv-tp__feedback-tips" id="mv-tp-tips-quick"></ul>
            </div>
          </div>

          <p class="mv-tp__feedback-note">Feedback is based on visual/technical checks (size, contrast, color, composition). It can&rsquo;t read text or detect faces like a human &mdash; final CTR also depends on your topic and audience.</p>
        </div>

        <div class="mv-tp__result-cta" id="mv-tp-result-cta">
          <div class="mv-tp__result-cta-text">
            <p class="mv-tp__result-cta-title">Want a thumbnail that actually gets clicks?</p>
            <p class="mv-tp__result-cta-sub">Use ready-made YouTube thumbnail backgrounds, styles &amp; overlays from Meroviee.</p>
          </div>
          <a class="mv-tp__btn mv-tp__btn--primary" href="<?php echo esc_url($atts['cta_url']); ?>" target="_blank" rel="noopener">Get the packs</a>
        </div>
      </div>
    </div>
  </div>

  <section class="mv-tp__section" aria-labelledby="mv-tp-how-title">
    <div class="mv-tp__section-head">
      <p class="mv-tp__eyebrow">How it works</p>
      <h2 class="mv-tp__section-title" id="mv-tp-how-title">Check your thumbnail in 3 simple steps</h2>
      <p class="mv-tp__section-sub">No signup, no software, no uploads. Everything runs in your browser.</p>
    </div>
    <div class="mv-tp__steps">
      <div class="mv-tp__step-card">
        <div class="mv-tp__step-num">01</div>
        <h3 class="mv-tp__step-title">Upload your thumbnail</h3>
        <p class="mv-tp__step-text">Drop in your PNG, JPG, or WebP. Your file stays on your device &mdash; we never upload it.</p>
      </div>
      <div class="mv-tp__step-card">
        <div class="mv-tp__step-num">02</div>
        <h3 class="mv-tp__step-title">Preview across YouTube</h3>
        <p class="mv-tp__step-text">See how it looks on Home, Search, Sidebar, and Mobile. Turn on the safe zone to spot risky areas.</p>
      </div>
      <div class="mv-tp__step-card">
        <div class="mv-tp__step-num">03</div>
        <h3 class="mv-tp__step-title">Fix issues &amp; publish</h3>
        <p class="mv-tp__step-text">Get instant checks for size, ratio, file weight, and readability &mdash; then export a preview to share.</p>
      </div>
    </div>
  </section>

  <section class="mv-tp__section mv-tp__section--faq" aria-labelledby="mv-tp-faq-title">
    <div class="mv-tp__section-head">
      <p class="mv-tp__eyebrow">FAQ</p>
      <h2 class="mv-tp__section-title" id="mv-tp-faq-title">YouTube thumbnail questions, answered</h2>
      <p class="mv-tp__section-sub">Quick answers to the most common thumbnail size and safe-zone questions.</p>
    </div>
    <div class="mv-tp__faq">
      <details class="mv-tp__faq-item">
        <summary class="mv-tp__faq-q">What is the best YouTube thumbnail size?</summary>
        <div class="mv-tp__faq-a"><p>The recommended YouTube thumbnail size is <strong>1280 &times; 720 pixels</strong> with a <strong>16:9</strong> aspect ratio. This keeps your thumbnail sharp on desktop and mobile.</p></div>
      </details>
      <details class="mv-tp__faq-item">
        <summary class="mv-tp__faq-q">What is the YouTube thumbnail safe zone?</summary>
        <div class="mv-tp__faq-a"><p>The safe zone is the area where your important text and faces should stay so they don&rsquo;t get covered by the video duration badge or cropped in different layouts. Keep key elements centered and away from the bottom-right corner.</p></div>
      </details>
      <details class="mv-tp__faq-item">
        <summary class="mv-tp__faq-q">Why does my thumbnail get cut off?</summary>
        <div class="mv-tp__faq-a"><p>Most cropping issues come from using the wrong aspect ratio (not 16:9) or placing text too close to the edges. Use 1280&times;720 and keep faces/text inside the safe zone shown in this tool.</p></div>
      </details>
      <details class="mv-tp__faq-item">
        <summary class="mv-tp__faq-q">Is my thumbnail uploaded to your server?</summary>
        <div class="mv-tp__faq-a"><p>No. This tool runs <strong>100% in your browser</strong>. Your image is never uploaded to Meroviee or any server &mdash; all checks happen locally on your device.</p></div>
      </details>
      <details class="mv-tp__faq-item">
        <summary class="mv-tp__faq-q">What file format and size should I use?</summary>
        <div class="mv-tp__faq-a"><p>Use <strong>JPG, PNG, or WebP</strong>. Keep the file size under <strong>2 MB</strong> (YouTube&rsquo;s upload limit for thumbnails) for fast uploads and best compatibility.</p></div>
      </details>
      <details class="mv-tp__faq-item">
        <summary class="mv-tp__faq-q">How can I make thumbnails that get more clicks?</summary>
        <div class="mv-tp__faq-a"><p>Use a clear subject, bold readable text (3&ndash;5 words), strong contrast, and a clean composition. If you want a head start, grab ready-made backgrounds and styles from our <a href="<?php echo esc_url($atts['cta_secondary_url']); ?>" target="_blank" rel="noopener">YouTube thumbnail packs</a>.</p></div>
      </details>
    </div>
  </section>

  <div class="mv-tp__footnote">
    <div class="mv-tp__footnote-inner">
      <p class="mv-tp__footnote-text"><span class="mv-tp__accent">Pro tip:</span> Thumbnails that win clicks use bold subjects, high contrast, and 3–5 words max. Grab ready-made backgrounds &amp; styles in our <a href="<?php echo esc_url($atts['cta_secondary_url']); ?>" target="_blank" rel="noopener">YouTube thumbnail packs</a>.</p>
      <a class="mv-tp__btn mv-tp__btn--primary mv-tp__btn--small" href="<?php echo esc_url($atts['cta_url']); ?>" target="_blank" rel="noopener">Explore packs</a>
    </div>
  </div>

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {"@type": "Question", "name": "What is the best YouTube thumbnail size?", "acceptedAnswer": {"@type": "Answer", "text": "The recommended YouTube thumbnail size is 1280 x 720 pixels with a 16:9 aspect ratio. This keeps your thumbnail sharp on desktop and mobile."}},
      {"@type": "Question", "name": "What is the YouTube thumbnail safe zone?", "acceptedAnswer": {"@type": "Answer", "text": "The safe zone is the area where your important text and faces should stay so they don't get covered by the video duration badge or cropped in different layouts. Keep key elements centered and away from the bottom-right corner."}},
      {"@type": "Question", "name": "Why does my thumbnail get cut off?", "acceptedAnswer": {"@type": "Answer", "text": "Most cropping issues come from using the wrong aspect ratio (not 16:9) or placing text too close to the edges. Use 1280x720 and keep faces and text inside the safe zone."}},
      {"@type": "Question", "name": "Is my thumbnail uploaded to your server?", "acceptedAnswer": {"@type": "Answer", "text": "No. This tool runs 100% in your browser. Your image is never uploaded to Meroviee or any server — all checks happen locally on your device."}},
      {"@type": "Question", "name": "What file format and size should I use?", "acceptedAnswer": {"@type": "Answer", "text": "Use JPG, PNG, or WebP. Keep the file size under 2 MB (YouTube's upload limit for thumbnails) for fast uploads and best compatibility."}},
      {"@type": "Question", "name": "How can I make thumbnails that get more clicks?", "acceptedAnswer": {"@type": "Answer", "text": "Use a clear subject, bold readable text (3–5 words), strong contrast, and a clean composition. Ready-made backgrounds and styles can speed up the process."}}
    ]
  }
  </script>
</div>
