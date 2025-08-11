// Haritam single-page behavior
(function(){
  const WA_NUMBER = "918015870354";
  const WA_TEXT = "Hi, I'd like to reserve a table.";

  document.addEventListener('DOMContentLoaded', function(){

    // Menu badges: from data-badges attribute
    document.querySelectorAll('.menu-card').forEach(card => {
      const bag = (card.getAttribute('data-badges') || '').split(',').map(s => s.trim()).filter(Boolean);
      if (bag.length) {
        const meta = card.querySelector('.meta');
        const wrap = document.createElement('div');
        wrap.className = 'badges';
        bag.forEach(lbl => {
          const span = document.createElement('span');
          span.className = 'badge ' + (lbl.toLowerCase().includes('millet') ? 'badge--millet' : (lbl.toLowerCase().includes('diabetic') ? 'badge--diabetic' : ''));
          span.textContent = lbl;
          wrap.appendChild(span);
        });
        meta.appendChild(wrap);
      }
    });

    // Header reserve button -> ensure WA link
    const reserve = document.getElementById('reserveBtn');
    if (reserve) reserve.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_TEXT);
  });
})();
