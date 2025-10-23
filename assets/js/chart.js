document.addEventListener('DOMContentLoaded', function() {
 
    // Access the ACF data from the global acfData object
    if (typeof LineChart !=='undefined' && LineChart){
        const canvasList = document.querySelectorAll(`#chart-line`);
        canvasList.forEach(function(canvasItem){
            var ctx = canvasItem.getContext('2d');
    
            // Destroy the chart if it already exists on the canvas
            if (canvasItem.chartInstance) {
                canvasItem.chartInstance.destroy();
            }
            Chart.defaults.color = "#00000";
            // Chart.defaults.font.family = "Poppins";
            
            new Chart(ctx, {
                type: LineChart.type,
                data: {
                  labels: LineChart.axisX,
                  datasets: [
                    {
                        label: LineChart.title,
                      data: LineChart.axisY,
                      backgroundColor: '#e01f8f',
                      borderColor:'#e01f8f',
                      cubicInterpolationMode: 'default',
                      fill: false,
                      borderSkipped: false,
                    },
                  ],
                },
                options: {
                    maintainAspectRatio: true,
                    aspectRatio: 2, 
                  scales: {
                    x: {
                      title: {
                        display: true,
                        text: LineChart.xlabel, // Adds a title to the x-axis
                        font: {
                          family: "Open Sans", // Customize font family for x-axis
                          size: 19
                        }
                      },
                      ticks: {
                        font: {
                          family: "Open Sans", // Customize font family for x-axis labels
                          size: 19
                        }
                      },
                      grid: {
                        display: false // Hide grid lines on the x-axis
                      }
                    },
                    y: {
                      title: {
                        display: true,
                        text: LineChart.ylabel, // Adds a title to the y-axis
                        font: {
                          family: "Open Sans", // Customize font family for y-axis
                          size: 19
                        }
                      },
                      ticks: {
                        beginAtZero: true, // Ensures the y-axis starts from 0
                        font: {
                          family: "Open Sans", // Customize font family for y-axis labels
                          size: 19
                        },
                        stepSize: LineChart.stepSize, // Set a fixed step size for the y-axis
                      },
                      grid: {
                        color: "#e0e0e0" // Customize the grid line color on the y-axis
                      }
                    }
                  }
                }
              });

        })
       
    }
    if (typeof BarChart !=='undefined' && BarChart){
        const canvasList = document.querySelectorAll(`#chart-bar`);
        canvasList.forEach(function(canvasItem){
            var ctx = canvasItem.getContext('2d');
    
            // Destroy the chart if it already exists on the canvas
            if (canvasItem.chartInstance) {
                canvasItem.chartInstance.destroy();
            }
            Chart.defaults.color = "#00000";
            // Chart.defaults.font.family = "Poppins";
            
            new Chart(ctx, {
                type: BarChart.type,
                data: {
                  labels: BarChart.axisX,
                  datasets: [
                    {   label: BarChart.title,
                        barPercentage: .98, // Adjust the bar width (1.0 is full width, lower values make bars narrower)
                        categoryPercentage:1, // Adjust the space between categories (lower values bring bars closer together)
                        borderRadius: {
                            topLeft: 7,
                            topRight: 7,
                            bottomLeft: 0,
                            bottomRight: 0
                        },
                        borderSkipped: 'bottom',
                      data: BarChart.axisY,
                      backgroundColor: '#e01f8f',
                      borderColor:'#e01f8f',
                      cubicInterpolationMode: 'default',
                      fill: false,
                      borderSkipped: false,
                   
                      maxBarThickness: 250 
                    },
                  ],
                },
                options: {
                    maintainAspectRatio: true,
                    aspectRatio: 1, 
                    
                  scales: {
                    x: {
                      
                      title: {
                        display: true,
                        text: BarChart.xlabel, // Adds a title to the x-axis
                        font: {
                          family: "Open Sans", // Customize font family for x-axis
                          size: 19
                        }
                      },
                      ticks: {
                        font: {
                          family: "Open Sans", // Customize font family for x-axis labels
                          size: 19
                        }
                      },
                      grid: {
                        display: false // Hide grid lines on the x-axis
                      }
                    },
                    y: {
                      title: {
                        display: true,
                        text: BarChart.ylabel, // Adds a title to the y-axis
                        font: {
                          family: "Open Sans", // Customize font family for y-axis
                          size: 19
                        }
                      },
                      beginAtZero: true, // Start from 0
                      suggestedMax: 600, // Suggests a maximum of 600 (if data allows it)
                      ticks: {
                        callback: function(value, index, values) {
                          return value; // Ensure labels are shown as they are (100, 200, 300, etc.)
                        },
                        font: {
                            family: "Open Sans", // Customize font family for x-axis labels
                            size: 19
                          },
                        stepSize: 100,  // Forces step size to 100 units
                        autoSkip: false,}, // Ensures every tick/label is shown and not skipped
                      grid: {
                        color: "#e0e0e0" // Customize the grid line color on the y-axis
                      }
                    }
                  },
                  plugins: {
                    legend: {
                        display: true, // Show legend with the dataset title
                        labels: {
                            font: {
                                size: 19// Set font size for the dataset label in the legend
                            }
                        }
                    }
                }
                }
              });

        })
       
    }
    if (typeof BarHorizontalChart !=='undefined' && BarHorizontalChart ){
        const canvasList = document.querySelectorAll(`#chart-horizontal-bar`);
        canvasList.forEach(function(canvasItem){
            var ctx = canvasItem.getContext('2d');
    
            // Destroy the chart if it already exists on the canvas
            if (canvasItem.chartInstance) {
                canvasItem.chartInstance.destroy();
            }
            Chart.defaults.color = "#00000";
            // Chart.defaults.font.family = "Poppins";
            
            var chart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: BarHorizontalChart.axisY, // Labels that will be displayed on the Y-axis
                    datasets: [{
                        label: 'Total', // Legend label for the dataset
                        data: BarHorizontalChart.axisX, // Data corresponding to each label
                        backgroundColor: '#f26122', // Bar color
                       
                    }]
                },
                options: {
                    indexAxis: 'y', // This switches the chart to horizontal
                    responsive: false, // Disable responsiveness to use fixed width and height
    
                    scales: {
                        x: {
                            beginAtZero: true, // Ensure the X-axis starts at zero
                            ticks: {
                                autoSkip: true, // Automatically skip ticks if there is not enough space
                                autoSkipPadding: 30, // Increase space between the x-axis points
                            }
                        },
                        y: {
                            beginAtZero: true, // Ensure Y-axis behaves correctly
                            ticks: {
                                font: {
                                    size: 14 // Set custom font size for y-axis labels
                                }
                            }
                        }
                    },
                    plugins: {
                        legend: {
                            display: true, // Enable legend
                            labels: {
                                font: {
                                    size: 16 // Customize the legend font size
                                }
                            }
                        }
                    }
                }
            });
        })
       
    }
    if (typeof MultipleBarChart !=='undefined' && MultipleBarChart){
        const canvasList = document.querySelectorAll(`#chart-horizontal-bar-multiple`);

       
        canvasList.forEach(function(canvasItem){
            var ctx = canvasItem.getContext('2d');
    
            // Destroy the chart if it already exists on the canvas
            if (canvasItem.chartInstance) {
                canvasItem.chartInstance.destroy();
            }
            Chart.defaults.color = "#00000";
            // Chart.defaults.font.family = "Poppins";
            
            var chart = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels:  MultipleBarChart.dataLabels, // Labels that will be displayed on the Y-axis
                    datasets: MultipleBarChart.datasets
                },
                options: {
                    indexAxis: 'y', // This switches the chart to horizontal
                    responsive: false, // Disable responsiveness to use fixed width and height
                   
                    scales: {
                        x: {
                            beginAtZero: true, // Ensure the X-axis starts at zero
                           
                                ticks: {
                                    maxTicksLimit: 5 // Limit the number of ticks on the x-axis
                                }
                            
                        },
                        y: {
                            beginAtZero: true, // Ensure Y-axis behaves correctly
                            stepSize: 5,
                            ticks: {
                                font: {
                                    size: 14 // Set custom font size for y-axis labels
                                }
                            }
                        }
                    },
                    plugins: {
                        legend: {
                            display: true, // Enable legend
                            labels: {
                                font: {
                                    size: 16 // Customize the legend font size
                                }
                            }
                        }
                    }
                }
            });
           
        })
        
    }
    if (typeof PieChart !=='undefined' && PieChart){
        
        const canvasList = document.querySelectorAll(`#pie-chart`);
        // Register the plugin globally
        

        canvasList.forEach(function(canvasItem){
            var ctx = canvasItem.getContext('2d');
    
            // Destroy the chart if it already exists on the canvas
            if (canvasItem.chartInstance) {
                canvasItem.chartInstance.destroy();
            }
            Chart.defaults.color = "#00000";
            // Chart.defaults.font.family = "Poppins";
            
            var chart = new Chart(ctx, {
                type: 'pie',
               
                data: {
                    labels: PieChart.dataLabels, // Labels that will be displayed on the Y-axis
                    datasets:[PieChart.datasets]
                },
              
                options: {
                    responsive: false,
                    maintainAspectRatio: false,
                plugins:{
                    outlabels: {
                        display: true,
                        color: '#000',
                        font: {
                            size: 12
                        }
                    }
                }  
               
                },

                 
            });
           
        })
        
    }
   
});

//var val = (val = acf.getFields({name:'x-axis'}).shift()) ? val.val() : '';
