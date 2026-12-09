<?php
if (!defined('ABSPATH')) {
    exit;
}
?>
<div class="mv-tp" id="mv-tp-root" data-cta-url="<?php echo esc_url($atts['cta_url']); ?>" data-cta-label="<?php echo esc_attr($atts['cta_label']); ?>" data-cta-secondary-url="<?php echo esc_url($atts['cta_secondary_url']); ?>" data-cta-secondary-label="<?php echo esc_attr($atts['cta_secondary_label']); ?>">
  <div class="mv-tp__bg" aria-hidden="true"></div>

  <div class="mv-tp__header">
    <p class="mv-tp__eyebrow">Free Creator Tool by Meroviee</p>
    <h2 class="mv-tp__title">YouTube Thumbnail <span class="mv-tp__accent">Safe-Zone</span> &amp; Preview</h2>
    <p class="mv-tp__sub">Upload your thumbnail and instantly see how it looks across YouTube. Check safe zones, size, and readability before you publish.</p>
  </div>

  <div class="mv-tp__app">
    <div class="mv-tp__panel mv-tp__panel--controls">
      <div class="mv-tp__card">
        <div class="mv-tp__card-head">
          <span class="mv-tp__step">1</span>
          <h3 class="mv-tp__card-title">Upload thumbnail</h3>
        </div>

        <label class="mv-tp__drop" id="mv-tp-drop" for="mv-tp-file">
          <input type="file" id="mv-tp-file" accept="image/png,image/jpeg,image/webp" class="mv-tp__file" />
          <div class="mv-tp__drop-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M12 16V4m0 0 4 4m-4-4-4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 20h16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
          </div>
          <div class="mv-tp__drop-text">
            <span class="mv-tp__drop-main"><strong>Click to upload</strong> or drag &amp; drop</span>
            <span class="mv-tp__drop-sub">PNG, JPG or WebP &bull; Recommended 1280&times;720</span>
          </div>
        </label>

        <div class="mv-tp__row mv-tp__row--actions">
          <button type="button" class="mv-tp__btn mv-tp__btn--ghost" id="mv-tp-sample">Use sample</button>
          <button type="button" class="mv-tp__btn mv-tp__btn--ghost" id="mv-tp-clear">Clear</button>
        </div>
      </div>

      <div class="mv-tp__card">
        <div class="mv-tp__card-head">
          <span class="mv-tp__step">2</span>
          <h3 class="mv-tp__card-title">Preview settings</h3>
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
          <span class="mv-tp__label">Preview mode</span>
          <div class="mv-tp__modes" role="radiogroup" aria-label="Preview mode">
            <label class="mv-tp__mode"><input type="radio" name="mv-tp-mode" value="home" checked /><span>Home</span></label>
            <label class="mv-tp__mode"><input type="radio" name="mv-tp-mode" value="search" /><span>Search</span></label>
            <label class="mv-tp__mode"><input type="radio" name="mv-tp-mode" value="sidebar" /><span>Sidebar</span></label>
            <label class="mv-tp__mode"><input type="radio" name="mv-tp-mode" value="mobile" /><span>Mobile</span></label>
          </div>
        </div>

        <div class="mv-tp__toggles">
          <label class="mv-tp__toggle"><input type="checkbox" id="mv-tp-safe" checked /><span class="mv-tp__toggle-ui"></span><span class="mv-tp__toggle-label">Show safe zone overlay</span></label>
          <label class="mv-tp__toggle"><input type="checkbox" id="mv-tp-timestamp" checked /><span class="mv-tp__toggle-ui"></span><span class="mv-tp__toggle-label">Show duration badge</span></label>
        </div>
      </div>

      <div class="mv-tp__card mv-tp__card--cta">
        <p class="mv-tp__cta-kicker">Need pro thumbnail assets?</p>
        <p class="mv-tp__cta-text">Get 60GB+ YouTube thumbnail backgrounds, styles &amp; overlays — ready to use.</p>
        <a class="mv-tp__btn mv-tp__btn--primary mv-tp__btn--full" href="<?php echo esc_url($atts['cta_url']); ?>" target="_blank" rel="noopener">
          <?php echo esc_html($atts['cta_label']); ?>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </a>
        <a class="mv-tp__cta-link" href="<?php echo esc_url($atts['cta_secondary_url']); ?>" target="_blank" rel="noopener"><?php echo esc_html($atts['cta_secondary_label']); ?> &rarr;</a>
      </div>
    </div>

    <div class="mv-tp__panel mv-tp__panel--preview">
      <div class="mv-tp__card mv-tp__card--preview">
        <div class="mv-tp__preview-top">
          <div>
            <p class="mv-tp__preview-label">Live preview</p>
            <p class="mv-tp__preview-mode-name" id="mv-tp-mode-name">YouTube Home feed</p>
          </div>
          <button type="button" class="mv-tp__btn mv-tp__btn--ghost mv-tp__btn--small" id="mv-tp-download">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 19h14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Download preview
          </button>
        </div>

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
          <div class="mv-tp__score" id="mv-tp-score">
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
      </div>
    </div>
  </div>

  <div class="mv-tp__footnote">
    <div class="mv-tp__footnote-inner">
      <p class="mv-tp__footnote-text"><span class="mv-tp__accent">Pro tip:</span> Thumbnails that win clicks use bold subjects, high contrast, and 3–5 words max. Grab ready-made backgrounds &amp; styles in our <a href="<?php echo esc_url($atts['cta_secondary_url']); ?>" target="_blank" rel="noopener">YouTube thumbnail packs</a>.</p>
    </div>
  </div>
</div>
