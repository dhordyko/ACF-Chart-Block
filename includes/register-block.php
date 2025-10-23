<?php
if ( ! defined( 'ABSPATH' ) ) exit;

function acf_charts_register_block() {
    if ( ! function_exists( 'acf_register_block_type' ) ) return;

    acf_register_block_type(array(
        'name'              => 'charts',
        'title'             => __('Charts', 'acf-charts-block'),
        'description'       => __('Display Chart.js charts using ACF fields', 'acf-charts-block'),
        'render_callback'   => 'acf_charts_render_block',
        'category'          => 'formatting',
        'icon'              => 'chart-bar',
        'keywords'          => array('charts', 'chart', 'graph'),
        'enqueue_assets'    => function() {
            wp_enqueue_script(
                'acf-charts-block-js',
                ACF_CHARTS_BLOCK_URL . 'assets/js/chart.js',
                array('jquery', 'chartjs', 'chartjs-datalabels'),
                null,
                true
            );
        },
        'mode'              => 'auto',
        'supports'          => array('align' => false),
    ));
}
add_action('acf/init', 'acf_charts_register_block');
