/* ============ Menu Data ============ */
const DISHES = [
  { id:1, name:'Truffle Margherita', cat:'lunch', price:24, rating:4.9, img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80', desc:'Wood-fired pizza with black truffle shavings and burrata.' },
  { id:2, name:'Wagyu Steakhouse', cat:'dinner', price:68, rating:5.0, img:'https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=700&q=80', desc:'A5 wagyu, smoked sea salt, charred asparagus.' },
  { id:3, name:'Butter Chicken Royale', cat:'dinner', price:28, rating:4.8, img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=80', desc:'Heritage recipe with creamy tomato gravy and saffron rice.' },
  { id:4, name:'Lobster Linguine', cat:'dinner', price:42, rating:4.9, img:'https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?auto=format&fit=crop&w=700&q=80', desc:'Fresh Maine lobster tossed in white wine and chili oil.' },
  { id:5, name:'Avocado Eggs Benedict', cat:'breakfast', price:18, rating:4.7, img:'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=80', desc:'Poached eggs, smashed avocado, hollandaise.' },
  { id:6, name:'Tiramisu Classico', cat:'dessert', price:14, rating:4.9, img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=700&q=80', desc:'Mascarpone, espresso-soaked ladyfingers, cocoa dust.' },
  { id:7, name:'Saffron Latte', cat:'drinks', price:8, rating:4.8, img:'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=700&q=80', desc:'Steamed milk, single-origin espresso, saffron threads.' },
  { id:8, name:'Lavender Crème Brûlée', cat:'dessert', price:15, rating:5.0, img:'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=700&q=80', desc:'Caramelized sugar crust over silky lavender custard.' },
  { id:9, name:'Garden Quinoa Bowl', cat:'lunch', price:19, rating:4.6, img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80', desc:'Tri-color quinoa, roasted veg, tahini drizzle.' },
  { id:10, name:'Smoked Salmon Tartare', cat:'dinner', price:32, rating:4.9, img:'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=700&q=80', desc:'House-cured salmon, capers, dill, brioche crisp.' },
  { id:11, name:'Belgian Waffle Tower', cat:'breakfast', price:16, rating:4.7, img:'https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=700&q=80', desc:'Buttermilk waffles, vanilla cream, fresh berries.' },
  { id:12, name:'Signature Old Fashioned', cat:'drinks', price:18, rating:5.0, img:'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=700&q=80', desc:'Aged bourbon, demerara, orange peel, smoked.' },
];

function dishCard(d) {
  const stars = '★'.repeat(Math.round(d.rating)) + '☆'.repeat(5 - Math.round(d.rating));
  return `
    <div class="dish-card" data-cat="${d.cat}">
      <div class="dish-img">
        <img src="${d.img}" alt="${d.name}" loading="lazy"/>
        <div class="dish-actions">
          <button title="Wishlist"><i class="fa-regular fa-heart"></i></button>
          <button title="Quick view"><i class="fa-regular fa-eye"></i></button>
        </div>
      </div>
      <div class="dish-body">
        <h3>${d.name}</h3>
        <div class="dish-rating">${stars} <span style="color:var(--muted)">(${d.rating})</span></div>
        <p style="color:var(--muted);font-size:.9rem">${d.desc}</p>
        <div class="dish-price">
          <strong>$${d.price}</strong>
          <button class="add-cart" onclick="window.bumpCart && window.bumpCart()"><i class="fa-solid fa-plus"></i> Add</button>
        </div>
      </div>
    </div>`;
}

/* Popular on home */
const pg = document.getElementById('popularGrid');
if (pg) pg.innerHTML = DISHES.slice(0, 8).map(dishCard).join('');

/* Full menu page */
const fullMenu = document.getElementById('fullMenu');
if (fullMenu) {
  const render = (cat='all', q='', sort='') => {
    let list = DISHES.filter(d => (cat === 'all' || d.cat === cat) && d.name.toLowerCase().includes(q.toLowerCase()));
    if (sort === 'price-asc') list.sort((a,b)=>a.price-b.price);
    if (sort === 'price-desc') list.sort((a,b)=>b.price-a.price);
    if (sort === 'rating') list.sort((a,b)=>b.rating-a.rating);
    fullMenu.innerHTML = list.length ? list.map(dishCard).join('') : `<p style="color:var(--muted);text-align:center;grid-column:1/-1">No dishes found.</p>`;
  };
  render();
  document.querySelectorAll('[data-menu-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-menu-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      render(btn.dataset.menuFilter, document.getElementById('menuSearch').value, document.getElementById('menuSort').value);
    });
  });
  document.getElementById('menuSearch')?.addEventListener('input', e => {
    const active = document.querySelector('[data-menu-filter].active')?.dataset.menuFilter || 'all';
    render(active, e.target.value, document.getElementById('menuSort').value);
  });
  document.getElementById('menuSort')?.addEventListener('change', e => {
    const active = document.querySelector('[data-menu-filter].active')?.dataset.menuFilter || 'all';
    render(active, document.getElementById('menuSearch').value, e.target.value);
  });
}
