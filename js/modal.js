// Modal Logic
const modalOverlay = document.getElementById('orderModal');
const closeModalBtn = document.getElementById('closeModal');
const modalBody = document.getElementById('modalBody');

function openModal(order) {
    const html = `
    <p><strong>Order ID:</strong> #${order.id}</p>
    <p><strong>Customer:</strong> ${order.customer}</p>
    <p><strong>Date:</strong> ${order.date}</p>
    <p><strong>Items:</strong> ${order.items}</p>
    <p><strong>Payment Method:</strong> ${order.payment}</p>
    <p><strong>Status:</strong> <span class="status-badge status-${order.status.toLowerCase()}">${order.status}</span></p>
    <hr style="margin: 1rem 0; border: 0; border-top: 1px solid var(--border-color);">
    <p style="font-size: 1.2rem; font-weight: 700;"><strong>Total:</strong> $${order.total.toFixed(2)}</p>
  `;

    modalBody.innerHTML = html;
    modalOverlay.classList.add('active');
}

function closeModal() {
    modalOverlay.classList.remove('active');
}

closeModalBtn.addEventListener('click', closeModal);

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal();
    }
});

// Expose to window so it can be called from app.js
window.openOrderModal = openModal;
