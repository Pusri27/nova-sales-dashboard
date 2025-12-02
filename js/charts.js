// Chart.js Setup
let revenueChartInstance = null;
let categoryChartInstance = null;
let weeklyChartInstance = null;

function initCharts(data) {
    // Common Options
    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: getComputedStyle(document.body).getPropertyValue('--text-secondary')
                }
            }
        },
        scales: {
            y: {
                grid: {
                    color: getComputedStyle(document.body).getPropertyValue('--border-color')
                },
                ticks: {
                    color: getComputedStyle(document.body).getPropertyValue('--text-secondary')
                }
            },
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    color: getComputedStyle(document.body).getPropertyValue('--text-secondary')
                }
            }
        }
    };

    // 1. Monthly Revenue Line Chart
    const ctxRevenue = document.getElementById('revenueChart').getContext('2d');

    // Destroy if exists
    if (revenueChartInstance) revenueChartInstance.destroy();

    revenueChartInstance = new Chart(ctxRevenue, {
        type: 'line',
        data: {
            labels: data.monthlyRevenue.map(d => d.month),
            datasets: [{
                label: 'Revenue ($)',
                data: data.monthlyRevenue.map(d => d.value),
                borderColor: '#4318ff',
                backgroundColor: 'rgba(67, 24, 255, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointRadius: 0,
                pointHoverRadius: 6
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                legend: { display: false },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                }
            }
        }
    });

    // 2. Category Sales Doughnut Chart
    const ctxCategory = document.getElementById('categoryChart').getContext('2d');

    if (categoryChartInstance) categoryChartInstance.destroy();

    categoryChartInstance = new Chart(ctxCategory, {
        type: 'doughnut',
        data: {
            labels: Object.keys(data.categorySales),
            datasets: [{
                data: Object.values(data.categorySales),
                backgroundColor: ['#4318ff', '#6ad2ff', '#eff4fb', '#05cd99'],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        color: getComputedStyle(document.body).getPropertyValue('--text-secondary')
                    }
                }
            },
            cutout: '70%'
        }
    });

    // 3. Weekly Orders Bar Chart
    const ctxWeekly = document.getElementById('weeklyChart').getContext('2d');

    if (weeklyChartInstance) weeklyChartInstance.destroy();

    weeklyChartInstance = new Chart(ctxWeekly, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Orders',
                data: data.weeklyOrders,
                backgroundColor: '#4318ff',
                borderRadius: 5,
                barThickness: 20
            }]
        },
        options: {
            ...commonOptions,
            plugins: {
                legend: { display: false }
            }
        }
    });
}

// Expose to window
window.updateCharts = initCharts;
