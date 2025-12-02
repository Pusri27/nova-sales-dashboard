// Products Page Logic

document.addEventListener('DOMContentLoaded', () => {
    loadProductsData();
    setupProductFilters();
    setupProductActions();
});

function loadProductsData() {
    if (!window.productsData) return;
    renderProducts(window.productsData);
}

function renderProducts(products) {
    const grid = document.querySelector('.products-grid');
    if (!grid) return;

    grid.innerHTML = '';

    if (products.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--text-secondary);">No products found</p>`;
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        let stockClass = 'in-stock';
        if (product.stock === 0) stockClass = 'out-of-stock';
        else if (product.stock < 10) stockClass = 'low-stock';

        // Determine status text based on stock if not present
        const statusText = product.stock === 0 ? 'Out of Stock' : (product.stock < 10 ? 'Low Stock' : 'In Stock');

        card.innerHTML = `
            <img src="${product.image || 'https://via.placeholder.com/500'}" alt="${product.name}" class="product-image">
            <div class="product-details">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <span class="product-price">${window.formatCurrency(product.price)}</span>
                <div class="product-meta">
                    <span class="stock-status">
                        <span class="stock-indicator ${stockClass}"></span> ${statusText} (${product.stock})
                    </span>
                </div>
                <div class="product-actions">
                    <button class="btn-edit" onclick="openProductModal(${product.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteProduct(${product.id})">Delete</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function setupProductFilters() {
    const filters = document.querySelectorAll('.filter-select');
    if (filters.length >= 2) {
        const categoryFilter = filters[0];
        const sortFilter = filters[1];

        categoryFilter.addEventListener('change', () => applyProductFilters());
        sortFilter.addEventListener('change', () => applyProductFilters());
    }
}

function applyProductFilters() {
    const filters = document.querySelectorAll('.filter-select');
    const category = filters[0].value;
    const sort = filters[1].value;

    let filtered = [...window.productsData];

    // Filter by Category
    if (category !== 'All Categories') {
        filtered = filtered.filter(p => p.category === category);
    }

    // Sort
    if (sort === 'Price: Low to High') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'Price: High to Low') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sort === 'Sort by: Newest') {
        filtered.sort((a, b) => b.id - a.id);
    }

    renderProducts(filtered);
}

function setupProductActions() {
    const addBtn = document.querySelector('.btn-primary');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            openProductModal();
        });
    }

    const form = document.getElementById('productForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            saveProduct();
        });
    }
}

// Modal Functions
window.openProductModal = function (id = null) {
    const modal = document.getElementById('productModal');
    const title = document.getElementById('productModalTitle');
    const form = document.getElementById('productForm');

    if (!modal || !form) return;

    if (id) {
        // Edit Mode
        const product = window.productsData.find(p => p.id === id);
        if (!product) return;

        title.textContent = 'Edit Product';
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productStock').value = product.stock;
        document.getElementById('productImage').value = product.image;
    } else {
        // Add Mode
        title.textContent = 'Add Product';
        form.reset();
        document.getElementById('productId').value = '';
    }

    modal.classList.add('active');
};

window.closeProductModal = function () {
    const modal = document.getElementById('productModal');
    if (modal) modal.classList.remove('active');
};

function saveProduct() {
    const id = document.getElementById('productId').value;
    const name = document.getElementById('productName').value;
    const category = document.getElementById('productCategory').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const stock = parseInt(document.getElementById('productStock').value);
    const image = document.getElementById('productImage').value;

    const newProduct = {
        id: id ? parseInt(id) : Date.now(), // Simple ID generation
        name,
        category,
        price,
        stock,
        image,
        status: stock === 0 ? 'Out of Stock' : (stock < 10 ? 'Low Stock' : 'In Stock')
    };

    if (id) {
        // Update existing
        const index = window.productsData.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            window.productsData[index] = newProduct;
        }
    } else {
        // Add new
        window.productsData.unshift(newProduct);
    }

    applyProductFilters(); // Re-render
    window.closeProductModal();
}

window.deleteProduct = function (id) {
    if (confirm('Are you sure you want to delete this product?')) {
        window.productsData = window.productsData.filter(p => p.id !== id);
        applyProductFilters(); // Re-render
    }
};
