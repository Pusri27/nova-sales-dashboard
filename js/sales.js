// Sales Page Logic

document.addEventListener('DOMContentLoaded', () => {
    loadSalesData();
    setupFilters();
});

function loadSalesData() {
    // Combine all orders from all years for the sales page
    const allOrders = [];
    if (window.salesData) {
        Object.values(window.salesData).forEach(yearData => {
            if (yearData.recentOrders) {
                allOrders.push(...yearData.recentOrders);
            }
        });
    }

    // Sort by date descending
    allOrders.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Store globally for filtering
    window.allSalesOrders = allOrders;

    renderSalesTable(allOrders);
}

function renderSalesTable(orders) {
    const tbody = document.querySelector('tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (orders.length === 0) {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td colspan="6" style="text-align: center; padding: 2rem; color: var(--text-secondary);">No transactions found</td>`;
        tbody.appendChild(tr);
        return;
    }

    orders.forEach(order => {
        const tr = document.createElement('tr');
        const statusClass = `status-${order.status.toLowerCase()}`;

        tr.innerHTML = `
            <td>#TRX-${order.id}</td>
            <td>${formatDate(order.date)}</td>
            <td>${order.customer}</td>
            <td>${window.formatCurrency(order.total)}</td>
            <td><span class="status-badge ${statusClass}">${order.status}</span></td>
            <td><button class="btn-icon"><i class="fa-solid fa-eye"></i></button></td>
        `;
        tbody.appendChild(tr);
    });
}

function setupFilters() {
    const statusFilter = document.querySelector('.filter-select');
    if (statusFilter) {
        statusFilter.addEventListener('change', (e) => {
            const status = e.target.value;
            filterSales(status);
        });
    }
}

function filterSales(status) {
    if (!window.allSalesOrders) return;

    let filtered = window.allSalesOrders;

    if (status !== 'All Statuses') {
        filtered = filtered.filter(order => order.status === status);
    }

    renderSalesTable(filtered);
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}
