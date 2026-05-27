import './style.css';
import { cartStore } from './store.js';

lucide.createIcons();
cartStore.updateBadge();

const API = 'https://dummyjson.com/products';
const grid = document.getElementById('productGrid');
const filterCats = document.getElementById('filterCats');
const loadMoreBtn = document.getElementById('loadMore');

let skip = 0, LIMIT = 12;
let currentCat = new URLSearchParams(window.location.search).get('category') || '';

const catList = [
  { slug: '', label: 'ALL_DATA' },
  { slug: 'mens-shoes', label: 'FOOTWEAR' },
  { slug: 'mens-watches', label: 'CHRONOS' },
  { slug: 'mens-shirts', label: 'APPAREL' }
];

function renderCats() {
  filterCats.innerHTML = catList.map(c => `
    <button class="btn-cyber" data-slug="${c.slug}" style="${c.slug === currentCat ? 'background:var(--neon-cyan); color:var(--bg-dark); padding: 0.5rem 1.5rem; font-size:0.875rem;' : 'padding: 0.5rem 1.5rem; font-size:0.875rem;'}">
      ${c.label}
    </button>
  `).join('');
  
  filterCats.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', (e) => {
      currentCat = e.target.dataset.slug;
      const url = new URL(window.location);
      currentCat ? url.searchParams.set('category', currentCat) : url.searchParams.delete('category');
      window.history.pushState({}, '', url);
      renderCats();
      loadProducts(true);
    });
  });
}

async function loadProducts(reset = false) {
  if (reset) { skip = 0; grid.innerHTML = `<div style="grid-column:1/-1;display:flex;"><div class="loader"></div></div>`; loadMoreBtn.style.display = 'none'; }
  try {
    const url = currentCat ? `${API}/category/${currentCat}?limit=${LIMIT}&skip=${skip}` : `${API}?limit=${LIMIT}&skip=${skip}`;
    const res = await fetch(url);
    const data = await res.json();
    if (reset) grid.innerHTML = '';
    
    data.products.forEach(p => {
      const card = document.createElement('div');
      card.className = 'sneaker-card glass';
      const pJson = JSON.stringify(p).replace(/'/g, "&#39;");
      card.innerHTML = `
        <a href="/product.html?id=${p.id}" style="text-decoration:none; color:inherit; display:block">
          <div class="card-img-wrap"><img src="${p.thumbnail}" alt="${p.title}"></div>
          <p style="font-size:0.75rem; color:#888; letter-spacing:2px; margin-bottom:0.5rem; text-transform:uppercase">ID: ${p.sku}</p>
          <h3 class="card-title">${p.title}</h3>
          <p class="card-price">$${p.price}</p>
        </a>
        <button onclick='window.addToCart(${pJson})' class="card-add"><i data-lucide="plus" style="width:18px;height:18px"></i></button>
      `;
      grid.appendChild(card);
    });
    lucide.createIcons();
    skip += LIMIT;
    loadMoreBtn.style.display = skip < data.total ? 'inline-block' : 'none';
  } catch (e) {
    grid.innerHTML = '<p style="text-align:center; width:100%">Connection Lost.</p>';
  }
}

window.addToCart = p => cartStore.addToCart(p);
loadMoreBtn.addEventListener('click', () => loadProducts(false));

document.addEventListener('DOMContentLoaded', () => {
  renderCats();
  loadProducts(true);
});
