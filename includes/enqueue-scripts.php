<?php
if ( ! defined( 'ABSPATH' ) ) exit;

/**
 * Enqueue Chart.js and plugins from CDN (front + editor).
 */
function acf_charts_enqueue_vendor() {
    // Chart.js core
    wp_enqueue_script(
        'chartjs',
        'https://cdn.jsdelivr.net/npm/chart.js',
        array(),
        null,
        true
    );

    // DataLabels plugin
    wp_enqueue_script(
        'chartjs-datalabels',
        'https://cdn.jsdelivr.net/npm/chartjs-plugin-datalabels@2.0.0',
        array('chartjs'),
        null,
        true
    );
}
add_action( 'enqueue_block_assets', 'acf_charts_enqueue_vendor' ); // loads in editor + frontend
