import './style.css';

AOS.init({ duration: 1000, once: true });
lucide.createIcons();

const API = 'https://dummyjson.com/products';

async function initProducts() {
  const grid = document.getElementById('productGrid');
  try {
    const res = await fetch(`${API}/category/mens-shoes?limit=6`);
    const data = await res.json();
    
    grid.innerHTML = data.products.map((p, i) => `
      <div class="sneaker-card glass" data-aos="fade-up" data-aos-delay="${i * 100}">
        <div class="card-img-wrap">
          <img src="${p.thumbnail}" alt="${p.title}">
        </div>
        <p style="font-size:0.75rem; color:#888; letter-spacing:2px; margin-bottom:0.5rem; text-transform:uppercase">ID: ${p.sku}</p>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-price">$${p.price}</p>
        <button class="card-add"><i data-lucide="plus" style="width:18px;height:18px"></i></button>
      </div>
    `).join('');
    lucide.createIcons();
  } catch (e) {
    grid.innerHTML = '<p style="text-align:center; width:100%">Connection Lost.</p>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initProducts();
});
