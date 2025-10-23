<?php 

$line_chart = get_field('line_chart');
$bar_chart = get_field('bar_chart');
$bar_horizontal_chart = get_field('bar_chart_horizontal');
$multiple_bars = get_field('multiple_bar');
$pie_chart = get_field('pie_chart');

if( $line_chart ): 
    wp_localize_script('acf-charts-block-js', 'LineChart', array(
        'type' =>  'line',
        'stepSize' =>    $line_chart['stepSize'],
        'axisX' =>  wp_list_pluck( $line_chart['x-axis'], 'data_item' ),
        'axisY' =>   array_map( 'floatval', wp_list_pluck( $line_chart['y-axis'], 'data_item' )) ,
        'title' =>   $line_chart['title'],
        'xlabel' =>   $line_chart['x-axis_label'],
        'ylabel' =>   $line_chart['y-axis_label'],
    ));?>
    <canvas id="chart-line" class="chart" ></canvas>
<?php endif;


if( $bar_chart ): 
    wp_localize_script('acf-charts-block-js', 'BarChart', array(
        'type' =>  'bar',
        'stepSize' =>    $bar_chart['stepSize'],
        'axisX' =>  wp_list_pluck( $bar_chart['x-axis'], 'data_item' ),
        'axisY' =>   array_map( 'floatval', wp_list_pluck($bar_chart['y-axis'], 'data_item' )) ,
        'title' =>   $bar_chart['title'],
        'xlabel' =>   $bar_chart['x-axis_label'],
        'ylabel' =>   $bar_chart['y-axis_label'],
    ));?>
     <canvas id="chart-bar" class="chart" style="width: 800px; height: 600px;"></canvas>
<?php endif;?>

<?php 

if( $bar_horizontal_chart ): 
 
    wp_localize_script('acf-charts-block-js', 'BarHorizontalChart', array(
       
        'type' =>  'bar',
        'stepSize' =>   $bar_horizontal_chart['stepSize'],
        'axisX' =>   array_map( 'floatval',wp_list_pluck($bar_horizontal_chart['x-axis'], 'data_item' )),
        'axisY' =>    wp_list_pluck( $bar_horizontal_chart['y-axis'], 'data_item' ) ,
        'title' =>   $bar_horizontal_chart['title'],
        'xlabel' =>   $bar_horizontal_chart['x-axis_label'],
        'ylabel' =>   $bar_horizontal_chart['y-axis_label'],
    ));?>
     <canvas id="chart-horizontal-bar" class="chart" width="1000px"></canvas>
<?php endif;?>

<?php 

if( $multiple_bars ): 
    if (!function_exists('modifyData')) {
    function modifyData($item) {
         $item['data'] = array_map( 'floatval',wp_list_pluck($item['data'], 'data_set_item'));  
         return $item;
    };
}
if (!function_exists('getLabels')) {
    function getLabels($item) {
        $labels = wp_list_pluck( $item['data'], 'group_label');  
         return $labels;
    };
}
    // Apply the modifications to the outer array of posts
    $modifiedPosts = array_map('modifyData', $multiple_bars['dataset']);
    $chart_labels = array_map('getLabels', $multiple_bars['dataset']);
 wp_localize_script('acf-charts-block-js', 'MultipleBarChart', array(
    
     'dataLabels' => $chart_labels[0],
     'datasets' =>   $modifiedPosts
    
 ));?>
  <canvas id="chart-horizontal-bar-multiple" class="chart" width="1000px"></canvas>
<?php endif;?>

<?php 

if( $pie_chart ): 
    if (!function_exists('transformData')) {
    function transformData($data) {
        $data_values = array_map(function($item) {
            return intval($item['data_set_item']); // Convert the string values to integers
        }, $data);
    
        // Extract 'backgroundColor' into an array
        $background_colors = array_map(function($item) {
            return $item['backgroundColor'];
        }, $data);
    
        // Return an object containing both arrays
        return (object) [
            'data' => $data_values,
            'backgroundColor' => $background_colors
        ];
    };
}
if (!function_exists('getPieLabels')) {
    function getPieLabels($item) {
        
        return $item['group_label'];
    };
}
    // Apply the modifications to the outer array of posts
    $datasets = transformData($pie_chart['data']);
    $chart_labels = array_map('getPieLabels', $pie_chart['data']);
     wp_localize_script('acf-charts-block-js', 'PieChart', array(
    
     'dataLabels' =>   $chart_labels ,
    'datasets' =>   $datasets
    
 ));?>
 <div class="pie-chart-wrapper" style="display:flex;align-items:center;gap:25px;">
 <canvas id="pie-chart" class="chart" width="500px"></canvas>
 <div class="info-wrapper" style="display:block;min-width:fit-content">
<?php
foreach($pie_chart['data'] as $item):?>
<div class="item-wrapper">
    <p style="display:flex; align-itmes:center;">
    <span style='font-size:50px;color:<?php echo $item['backgroundColor'];?>;display:flex; align-items:center;'>&#9632;</span>
        <span style="display:flex; align-items:center;"><?php echo $item['group_label']; ?>:</span>
        <span style="display:flex; align-items:center;"><?php echo $item['data_set_item']; ?>%</span>
    </p>
</div>    
<?php endforeach;?>
 </div>
 </div>
 
<?php endif;?>
