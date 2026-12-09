<?php
/**
 * Plugin Name: Meroviee Thumbnail Preview
 * Description: YouTube thumbnail safe-zone & preview tool for Meroviee. Use shortcode: [mv_thumbnail_preview]
 * Version: 1.4.2
 * Author: Meroviee
 * License: GPL-2.0-or-later
 */

if (!defined('ABSPATH')) {
    exit;
}

define('MVTP_VERSION', '1.4.2');
define('MVTP_PATH', plugin_dir_path(__FILE__));
define('MVTP_URL', plugin_dir_url(__FILE__));

add_shortcode('mv_thumbnail_preview', function ($atts) {
    $atts = shortcode_atts([
        'cta_url' => 'https://meroviee.com/product/master-youtube/',
        'cta_label' => 'Get Master YouTube Pack',
        'cta_secondary_url' => 'https://meroviee.com/product/master-meroviee/',
        'cta_secondary_label' => 'See Master Meroviee Bundle',
    ], $atts, 'mv_thumbnail_preview');

    // Ensure labels are never empty
    if (empty(trim($atts['cta_label']))) { $atts['cta_label'] = 'Get Master YouTube Pack'; }
    if (empty(trim($atts['cta_secondary_label']))) { $atts['cta_secondary_label'] = 'See Master Meroviee Bundle'; }

    wp_enqueue_style(
        'mv-thumbnail-preview',
        MVTP_URL . 'assets/style.css',
        [],
        MVTP_VERSION
    );

    wp_enqueue_script(
        'mv-thumbnail-preview',
        MVTP_URL . 'assets/app.js',
        [],
        MVTP_VERSION,
        true
    );

    wp_localize_script('mv-thumbnail-preview', 'MVTP_CONFIG', [
        'ctaUrl' => esc_url($atts['cta_url']),
        'ctaLabel' => sanitize_text_field($atts['cta_label']),
        'ctaSecondaryUrl' => esc_url($atts['cta_secondary_url']),
        'ctaSecondaryLabel' => sanitize_text_field($atts['cta_secondary_label']),
        'assetUrl' => esc_url(MVTP_URL . 'assets/'),
    ]);

    ob_start();
    include MVTP_PATH . 'templates/tool.php';
    return ob_get_clean();
});
