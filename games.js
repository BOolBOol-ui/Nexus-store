// ===== حماية الصفحة: لازم تسجيل دخول =====
const user = JSON.parse(localStorage.getItem('nx_session') || 'null');
if (!user) location.replace('login.html'); else init();

function init() {
  const $ = s => document.querySelector(s);
  const grid = $('#grid'), bgs = document.querySelectorAll('.bg');
  let cat = 'All', q = '', cur = 0;
  const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));

  $('#who').textContent = user.name;
  $('#logout').onclick = () => { localStorage.removeItem('nx_session'); location.href = 'login.html'; };

  // رسم الكروت حسب البحث والفلتر (لو الصورة ناقصة تفضل الخلفية الملونة + الاسم)
  function render() {
    const list = games.filter(g => (cat === 'All' || g.category === cat) && g.name.toLowerCase().includes(q));
    grid.innerHTML = list.map(g => `
      <article class="card" data-id="${g.id}" tabindex="0">
        <div class="thumb" style="--h:${g.hue}"><span>${g.name}</span>
          <img src="${g.img}" alt="${g.name} cover" loading="lazy" onerror="this.remove()"></div>
        <div class="info"><h3>${g.name}</h3><small class="cat">${g.category}</small>
          <div class="stars">${stars(g.rating)} <em>${g.rating}</em></div>
          <div class="row"><b>$${g.price}</b><button class="btn sm">View Details</button></div></div>
      </article>`).join('') || '<p class="empty">No games found.</p>';
  }

  // تبديل الخلفية بـ Crossfade بين طبقتين
  function setBg(g) {
    const next = bgs[1 - cur], prev = bgs[cur];
    next.style.backgroundImage = `linear-gradient(135deg,hsl(${g.hue} 70% 30%),#0b0b1a)`;
    const im = new Image();
    im.onload = () => next.style.backgroundImage = `url("${g.img}")`;
    im.src = g.img;
    next.classList.add('on'); prev.classList.remove('on'); cur = 1 - cur;
  }

  function openGame(id) {
    const g = games.find(x => x.id === id);
    $('#dName').textContent = g.name; $('#dCat').textContent = g.category;
    $('#dStars').textContent = stars(g.rating) + ' ' + g.rating;
    $('#dDesc').textContent = g.desc; $('#dPrice').textContent = '$' + g.price;
    $('#buy').textContent = 'Buy Now';
    setBg(g); document.body.classList.add('open');
  }
  function closeGame() { document.body.classList.remove('open'); bgs.forEach(b => b.classList.remove('on')); }

  const pick = e => { const c = e.target.closest('.card'); if (c) openGame(+c.dataset.id); };
  grid.onclick = pick;
  grid.onkeydown = e => e.key === 'Enter' && pick(e);
  $('#close').onclick = closeGame;
  $('#buy').onclick = e => e.target.textContent = 'Added ✓';
  document.addEventListener('keydown', e => e.key === 'Escape' && closeGame());
  // الضغط برّه البانل يقفلها
  document.addEventListener('click', e => { if (!e.target.closest('.card,.detail,.chip,#search')) closeGame(); });

  $('#search').oninput = e => { q = e.target.value.trim().toLowerCase(); render(); };
  document.querySelectorAll('.chip').forEach(c => c.onclick = () => {
    document.querySelectorAll('.chip').forEach(x => x.classList.toggle('active', x === c));
    cat = c.dataset.cat; render();
  });
  render();
}
