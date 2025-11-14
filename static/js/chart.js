// ===== CHART.JS UNTUK MSY =====
let msyChart = null;

// Inisialisasi chart saat halaman load
document.addEventListener('DOMContentLoaded', function() {
    initChart();
});

function initChart() {
    const ctx = document.getElementById('msyChart');
    
    if (!ctx) {
        console.error('Canvas msyChart tidak ditemukan!');
        return;
    }

    const chartCtx = ctx.getContext('2d');
    
    // Data awal
    const initialData = {
        labels: ['Tahun 1', 'Tahun 2', 'Tahun 3', 'Tahun 4', 'Tahun 5'],
        datasets: [{
            label: 'Total Tangkapan (kg)',
            data: [200, 220, 240, 230, 250],
            borderColor: '#f5a425',
            backgroundColor: 'rgba(245, 164, 37, 0.2)',
            borderWidth: 3,
            tension: 0.4,
            fill: true
        }, {
            label: 'MSY Target (kg)',
            data: [250, 250, 250, 250, 250],
            borderColor: '#fff',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderWidth: 2,
            borderDash: [10, 5],
            tension: 0,
            fill: false
        }]
    };

    msyChart = new Chart(chartCtx, {
        type: 'line',
        data: initialData,
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        color: '#fff',
                        font: {
                            family: 'Montserrat',
                            size: 12,
                            weight: 600
                        },
                        padding: 15
                    }
                },
                title: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(22,34,57,0.9)',
                    titleColor: '#f5a425',
                    bodyColor: '#fff',
                    titleFont: {
                        family: 'Montserrat',
                        size: 14,
                        weight: 700
                    },
                    bodyFont: {
                        family: 'Montserrat',
                        size: 12
                    },
                    padding: 12,
                    borderColor: '#f5a425',
                    borderWidth: 1
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: '#fff',
                        font: {
                            family: 'Montserrat',
                            size: 11
                        }
                    },
                    grid: {
                        color: 'rgba(255,255,255,0.1)',
                        borderColor: 'rgba(255,255,255,0.2)'
                    }
                },
                y: {
                    ticks: {
                        color: '#fff',
                        font: {
                            family: 'Montserrat',
                            size: 11
                        },
                        callback: function(value) {
                            return value + ' kg';
                        }
                    },
                    grid: {
                        color: 'rgba(255,255,255,0.1)',
                        borderColor: 'rgba(255,255,255,0.2)'
                    },
                    beginAtZero: true
                }
            }
        }
    });
}

// Fungsi update chart dari game.js
function updateChart(data) {
    if (!msyChart) {
        console.warn('Chart belum diinisialisasi');
        return;
    }

    const currentData = msyChart.data.datasets[0].data;
    const currentLabels = msyChart.data.labels;

    // Tambah data baru
    currentData.push(data.total_catch);
    currentLabels.push(`Tahun ${currentLabels.length + 1}`);

    // Limit data maksimal 10 points
    if (currentData.length > 10) {
        currentData.shift();
        currentLabels.shift();
    }

    // Update chart
    msyChart.update();
}

// Export function untuk digunakan di game.js
window.updateChart = updateChart;