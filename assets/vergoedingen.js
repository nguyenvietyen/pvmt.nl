(function () {
    var searchInput = document.getElementById('vergoeding-search');
    var paidCheckbox = document.getElementById('vergoeding-only-paid');
    var countEl = document.getElementById('vergoeding-count');
    var rows = Array.prototype.slice.call(
        document.querySelectorAll('table.vergoedingen-active tbody tr')
    );

    function filterTable() {
        var query = (searchInput.value || '').trim().toLowerCase();
        var onlyPaid = paidCheckbox.checked;
        var visible = 0;

        rows.forEach(function (row) {
            var text = row.textContent.toLowerCase();
            var amount = parseInt(row.dataset.amount || '0', 10);
            var matchesQuery = !query || text.indexOf(query) !== -1;
            var matchesPaid = !onlyPaid || amount > 0;
            var show = matchesQuery && matchesPaid;
            row.style.display = show ? '' : 'none';
            if (show) {
                visible += 1;
            }
        });

        countEl.textContent = visible + ' van ' + rows.length + ' pakketten';
    }

    if (searchInput && paidCheckbox && countEl && rows.length) {
        searchInput.addEventListener('input', filterTable);
        paidCheckbox.addEventListener('change', filterTable);
        filterTable();
    }
})();
