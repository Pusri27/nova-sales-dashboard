// Main Application Logic

async function loadData() {
    try {
        // Use inlined data from js/data.js
        const data = window.salesData;

        if (!data) {
            console.error('Sales data not found!');
            return;
        }

        // Initialize Filters with Data
        window.setFilterData(data);

        // Initial Load (Default Year 2024)
        updateDashboard(data['2024']);

    } catch (error) {
        console.error('Error loading data:', error);
    }
}

function updateDashboard(yearData, category = 'all', month = 'all') {
    if (!yearData) return;

    // 1. Update KPIs
    // Note: In a real app, KPIs would also be filtered by month/category.
    // For this demo, we keep KPIs as yearly totals unless we want to calculate them on the fly.
    // Let's keep them as yearly for now as per original scope, or we could filter them if data allowed.
    // Given the JSON structure, KPIs are pre-calculated for the year.

    let revenue = yearData.kpi.totalRevenue;

    if (month && month !== 'all') {
        const monthData = yearData.monthlyRevenue.find(m => m.month === month);
        if (monthData) {
            revenue = monthData.value;
        }
    }

    document.getElementById('kpiRevenue').textContent = window.formatCurrency(revenue);
    document.getElementById('kpiOrders').textContent = yearData.kpi.totalOrders.toLocaleString();
    document.getElementById('kpiCustomers').textContent = yearData.kpi.totalCustomers.toLocaleString();
    document.getElementById('kpiConversion').textContent = `${yearData.kpi.conversionRate}%`;
    document.getElementById('kpiAvgOrder').textContent = window.formatCurrency(yearData.kpi.avgOrderValue);
    document.getElementById('kpiReturning').textContent = `${yearData.kpi.returningCustomers}%`;

    // 2. Update Charts
    window.updateCharts(yearData);

    // 3. Update Table with Filter
    let filteredOrders = yearData.recentOrders;

    // Filter by Category
    if (category && category !== 'all') {
        filteredOrders = filteredOrders.filter(order => order.category === category);
    }

    // Filter by Month
    if (month && month !== 'all') {
        const monthMap = {
            'Jan': '01', 'Feb': '02', 'Mar': '03', 'Apr': '04', 'May': '05', 'Jun': '06',
            'Jul': '07', 'Aug': '08', 'Sep': '09', 'Oct': '10', 'Nov': '11', 'Dec': '12'
        };
        const targetMonth = monthMap[month];
        filteredOrders = filteredOrders.filter(order => {
            const orderMonth = order.date.split('-')[1];
            return orderMonth === targetMonth;
        });
    }

    updateTable(filteredOrders);
}

function updateTable(orders) {
    const tbody = document.getElementById('ordersTableBody');
    tbody.innerHTML = '';

    if (orders.length === 0) {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-secondary);">No orders found for this selection</td>`;
        tbody.appendChild(tr);
        return;
    }

    orders.forEach(order => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
      <td>#${order.id}</td>
      <td>${order.customer}</td>
      <td>${order.items}</td>
      <td>${window.formatCurrency(order.total)}</td>
      <td><span class="status-badge status-${order.status.toLowerCase()}">${order.status}</span></td>
      <td><button class="btn-view" onclick='window.openOrderModal(${JSON.stringify(order)})'>View</button></td>
    `;
        tbody.appendChild(tr);
    });
}

// Expose updateDashboard to window for filters.js
window.updateDashboard = updateDashboard;

// Start App
document.addEventListener('DOMContentLoaded', loadData);
