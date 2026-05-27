import './style.css';
import { cartStore } from './store.js';

lucide.createIcons();
cartStore.updateBadge();

const container = document.getElementById('productContainer');
const id = new URLSearchParams(window.location.search).get('id');
let qty = 1;

async function load() {
  if (!id) return;
  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    const p = await res.json();
    document.title = `${p.title} - NEXUS`;
    
    const pJson = JSON.stringify(p).replace(/'/g, "&#39;");
    
    container.innerHTML = `
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:4rem; align-items:center;">
        <div class="glass" style="padding:4rem; border-radius:12px; position:relative;">
          <div style="position:absolute; top:20px; left:20px; font-size:0.75rem; letter-spacing:2px; color:#888;">TARGET // ${p.sku}</div>
          <img src="${p.thumbnail}" alt="${p.title}" style="width:100%; filter:drop-shadow(0 0 30px rgba(0,255,204,0.3)); transform: rotate(-5deg);">
        </div>
        <div>
          <p class="text-neon" style="letter-spacing:4px; font-size:0.875rem; font-weight:700; margin-bottom:1rem; text-transform:uppercase;">CLASS // ${p.category}</p>
          <h1 class="glitch-title" style="font-size:3rem; margin-bottom:1.5rem;">${p.title}</h1>
          <p style="font-size:2.5rem; font-weight:700; color:var(--neon-pink); margin-bottom:1.5rem;">$${p.price}</p>
          <div style="background:var(--bg-panel); border:1px solid rgba(255,255,255,0.05); padding:1.5rem; border-radius:8px; margin-bottom:2rem; font-size:0.875rem; color:#ccc; line-height:1.8;">
            > DETAILS_ <br>
            ${p.description}
          </div>
          
          <div style="display:flex; gap:1.5rem; align-items:center;">
            <div style="display:flex; align-items:center; border:1px solid var(--neon-cyan); height:3.5rem;">
              <button onclick="window.updateQty(-1)" style="width:3rem; background:transparent; border:none; color:var(--text-main); font-size:1.5rem; cursor:pointer">-</button>
              <span id="qtyDisplay" style="width:3rem; text-align:center; font-weight:700; font-size:1.25rem;">1</span>
              <button onclick="window.updateQty(1)" style="width:3rem; background:transparent; border:none; color:var(--text-main); font-size:1.5rem; cursor:pointer">+</button>
            </div>
            <button onclick='window.addToCart(${pJson})' class="btn-cyber" style="flex:1; height:3.5rem; display:flex; justify-content:center; align-items:center; gap:0.5rem;">
              <i data-lucide="cpu" style="width:20px"></i> INITIALIZE PURCHASE
            </button>
          </div>
        </div>
      </div>
    `;
    lucide.createIcons();
  } catch (e) {
    container.innerHTML = '<p>Connection Error.</p>';
  }
}

window.updateQty = d => { qty = Math.max(1, qty + d); document.getElementById('qtyDisplay').textContent = qty; };
window.addToCart = p => { cartStore.addToCart(p, qty); qty = 1; document.getElementById('qtyDisplay').textContent = 1; };

document.addEventListener('DOMContentLoaded', load);
