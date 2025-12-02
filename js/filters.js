// Filter Logic
const yearFilter = document.getElementById('yearFilter');
const monthFilter = document.getElementById('monthFilter');
const categoryFilter = document.getElementById('categoryFilter');

// We need access to the full data to filter
let allData = null;

function setFilterData(data) {
    allData = data;
}

function handleFilterChange() {
    const selectedYear = yearFilter.value;
    const selectedCategory = categoryFilter.value;
    const selectedMonth = monthFilter.value;

    if (allData && allData[selectedYear]) {
        // Trigger global update function (defined in app.js)
        if (window.updateDashboard) {
            window.updateDashboard(allData[selectedYear], selectedCategory, selectedMonth);
        }
    }
}

yearFilter.addEventListener('change', handleFilterChange);
monthFilter.addEventListener('change', handleFilterChange);
categoryFilter.addEventListener('change', handleFilterChange);

window.setFilterData = setFilterData;
