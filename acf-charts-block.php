<?php
/**
 * Plugin Name: ACF Charts Block
 * Description: Custom ACF block integrating Chart.js (Line, Bar, Horizontal, Multiple, Pie charts) via CDN.
 * Version: 1.1
 * Author: ChatGPT
 * Text Domain: acf-charts-block
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

define( 'ACF_CHARTS_BLOCK_PATH', plugin_dir_path( __FILE__ ) );
define( 'ACF_CHARTS_BLOCK_URL', plugin_dir_url( __FILE__ ) );

require_once ACF_CHARTS_BLOCK_PATH . 'includes/enqueue-scripts.php';
require_once ACF_CHARTS_BLOCK_PATH . 'includes/register-block.php';
require_once ACF_CHARTS_BLOCK_PATH . 'includes/render-chart.php';
