// Currency Conversion Utility

const CURRENCY_RATES = {
    'USD': 1,
    'EUR': 0.92,
    'GBP': 0.79
};

const CURRENCY_LOCALES = {
    'USD': 'en-US',
    'EUR': 'de-DE',
    'GBP': 'en-GB'
};

function getCurrency() {
    return localStorage.getItem('novaSalesCurrency') || 'USD';
}

function setCurrency(currency) {
    if (CURRENCY_RATES[currency]) {
        localStorage.setItem('novaSalesCurrency', currency);
        return true;
    }
    return false;
}

function formatCurrency(amount) {
    const currency = getCurrency();
    const rate = CURRENCY_RATES[currency] || 1;
    const convertedAmount = amount * rate;
    const locale = CURRENCY_LOCALES[currency] || 'en-US';

    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency
    }).format(convertedAmount);
}

// Expose to window
window.formatCurrency = formatCurrency;
window.getCurrency = getCurrency;
window.setCurrency = setCurrency;
