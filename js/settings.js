// Settings Page Logic

document.addEventListener('DOMContentLoaded', () => {
    setupSettingsTabs();
    setupSettingsForm();
    loadSettings();
});

function setupSettingsTabs() {
    const tabs = document.querySelectorAll('.settings-nav-item');

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));

            // Add active class to clicked tab
            tab.classList.add('active');

            // In a real app, this would switch content sections
            // For now, we just update the UI state
            const sectionName = tab.textContent;
            updateSettingsContent(sectionName);
        });
    });
}

function updateSettingsContent(sectionName) {
    const title = document.querySelector('.settings-content h3');
    if (title) {
        title.textContent = `${sectionName} Settings`;
    }
    // Here we would swap out the form content based on the section
}

function setupSettingsForm() {
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            saveSettings();
        });
    }
}

function saveSettings() {
    const inputs = document.querySelectorAll('.form-input');
    const settings = {};

    inputs.forEach(input => {
        // Simple key generation based on label or index
        const key = input.previousElementSibling ? input.previousElementSibling.textContent : 'setting_' + Math.random();
        settings[key] = input.value;

        // Special handling for Currency
        if (key === 'Currency') {
            window.setCurrency(input.value);
        }
    });

    // Save other settings to localStorage
    localStorage.setItem('novaSalesSettings', JSON.stringify(settings));

    alert('Settings saved successfully! The page will reload to apply changes.');
    location.reload();
}

function loadSettings() {
    const saved = localStorage.getItem('novaSalesSettings');
    const currentCurrency = window.getCurrency();

    // Set Currency Dropdown
    const currencySelect = document.querySelector('select.form-input'); // Assuming it's the only select for now or finding by label would be better
    if (currencySelect) {
        // Find the currency select specifically if there are multiple
        const formGroups = document.querySelectorAll('.form-group');
        formGroups.forEach(group => {
            const label = group.querySelector('.form-label');
            if (label && label.textContent === 'Currency') {
                const select = group.querySelector('select');
                if (select) select.value = currentCurrency;
            }
        });
    }

    if (saved) {
        const settings = JSON.parse(saved);
        // Logic to repopulate inputs would go here
        // For this demo, we just acknowledge it exists
        console.log('Settings loaded:', settings);
    }
}
