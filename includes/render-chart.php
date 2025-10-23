<?php
if ( ! defined( 'ABSPATH' ) ) exit;

function acf_charts_render_block( $block, $content = '', $is_preview = false, $post_id = 0 ) {
    include ACF_CHARTS_BLOCK_PATH . 'templates/chart.php';
}
