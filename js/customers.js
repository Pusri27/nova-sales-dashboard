// Customers Page Logic

document.addEventListener('DOMContentLoaded', () => {
    loadCustomersData();
    setupCustomerActions();
});

function loadCustomersData() {
    if (!window.customersData) return;
    renderCustomers(window.customersData);
}

function renderCustomers(customers) {
    const tbody = document.querySelector('tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (customers.length === 0) {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td colspan="7" style="text-align: center; padding: 2rem; color: var(--text-secondary);">No customers found</td>`;
        tbody.appendChild(tr);
        return;
    }

    customers.forEach(customer => {
        const tr = document.createElement('tr');
        const avatarStyle = customer.color ? `background-color: ${customer.color};` : '';

        tr.innerHTML = `
            <td>
                <div style="display: flex; align-items: center; gap: 0.8rem;">
                    <div class="avatar" style="width: 32px; height: 32px; font-size: 0.8rem; ${avatarStyle}">${customer.avatar}</div>
                    <span>${customer.name}</span>
                </div>
            </td>
            <td>${customer.email}</td>
            <td>${customer.phone}</td>
            <td>${customer.orders}</td>
            <td>${window.formatCurrency(customer.spend)}</td>
            <td>${formatDate(customer.lastOrder)}</td>
            <td>
                <button class="btn-icon" onclick="openCustomerModal(${customer.id})"><i class="fa-solid fa-pen"></i></button>
                <button class="btn-icon" onclick="deleteCustomer(${customer.id})"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function setupCustomerActions() {
    const addBtn = document.querySelector('.btn-primary');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            openCustomerModal();
        });
    }

    const form = document.getElementById('customerForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            saveCustomer();
        });
    }
}

// Modal Functions
window.openCustomerModal = function (id = null) {
    const modal = document.getElementById('customerModal');
    const title = document.getElementById('customerModalTitle');
    const form = document.getElementById('customerForm');

    if (!modal || !form) return;

    if (id) {
        // Edit Mode
        const customer = window.customersData.find(c => c.id === id);
        if (!customer) return;

        title.textContent = 'Edit Customer';
        document.getElementById('customerId').value = customer.id;
        document.getElementById('customerName').value = customer.name;
        document.getElementById('customerEmail').value = customer.email;
        document.getElementById('customerPhone').value = customer.phone;
        document.getElementById('customerSpend').value = customer.spend;
    } else {
        // Add Mode
        title.textContent = 'Add Customer';
        form.reset();
        document.getElementById('customerId').value = '';
        document.getElementById('customerSpend').value = '0';
    }

    modal.classList.add('active');
};

window.closeCustomerModal = function () {
    const modal = document.getElementById('customerModal');
    if (modal) modal.classList.remove('active');
};

function saveCustomer() {
    const id = document.getElementById('customerId').value;
    const name = document.getElementById('customerName').value;
    const email = document.getElementById('customerEmail').value;
    const phone = document.getElementById('customerPhone').value;
    const spend = parseFloat(document.getElementById('customerSpend').value);

    // Generate initials for avatar
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

    // Random color for new customers
    const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c'];
    const color = colors[Math.floor(Math.random() * colors.length)];

    const newCustomer = {
        id: id ? parseInt(id) : Date.now(),
        name,
        email,
        phone,
        orders: id ? (window.customersData.find(c => c.id == id)?.orders || 0) : 0, // Preserve orders or 0
        spend,
        lastOrder: id ? (window.customersData.find(c => c.id == id)?.lastOrder || new Date().toISOString()) : new Date().toISOString(),
        avatar: initials,
        color: id ? (window.customersData.find(c => c.id == id)?.color || color) : color
    };

    if (id) {
        // Update existing
        const index = window.customersData.findIndex(c => c.id === parseInt(id));
        if (index !== -1) {
            window.customersData[index] = newCustomer;
        }
    } else {
        // Add new
        window.customersData.unshift(newCustomer);
    }

    renderCustomers(window.customersData);
    window.closeCustomerModal();
}

window.deleteCustomer = function (id) {
    if (confirm('Are you sure you want to delete this customer?')) {
        window.customersData = window.customersData.filter(c => c.id !== id);
        renderCustomers(window.customersData);
    }
};

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}
