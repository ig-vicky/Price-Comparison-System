document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('search-form');
  const queryInput = document.getElementById('query');
  const resultsTable = document.getElementById('results');
  const resultsBody = resultsTable.querySelector('tbody');
  const summary = document.getElementById('summary');
  const summaryText = document.getElementById('summary-text');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const q = queryInput.value.trim();
    if (!q) return;

    summary.classList.add('hidden');
    resultsTable.classList.add('hidden');
    resultsBody.innerHTML = '';

    try {
      const resp = await fetch(`/api/compare?q=${encodeURIComponent(q)}`);
      const data = await resp.json();

      summaryText.textContent = `Showing ${data.results.length} offers for \"${data.query}\"`;
      summary.classList.remove('hidden');

      data.results.forEach((r, idx) => {
        const tr = document.createElement('tr');
        if (idx === 0) tr.classList.add('best');

        const sellerTd = document.createElement('td');
        sellerTd.textContent = r.source;
        tr.appendChild(sellerTd);

        const priceTd = document.createElement('td');
        priceTd.textContent = parseFloat(r.price).toFixed(2);
        tr.appendChild(priceTd);

        const linkTd = document.createElement('td');
        const a = document.createElement('a');
        a.href = r.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = 'View';
        linkTd.appendChild(a);
        tr.appendChild(linkTd);

        resultsBody.appendChild(tr);
      });

      resultsTable.classList.remove('hidden');
    } catch (err) {
      summaryText.textContent = 'Error fetching prices. See console for details.';
      summary.classList.remove('hidden');
      console.error(err);
    }
  });
});
