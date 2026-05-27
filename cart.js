import './style.css';
import { cartStore } from './store.js';

lucide.createIcons();
cartStore.updateBadge();

const cartItems = document.getElementById('cartItems');
const subTotal = document.getElementById('subTotal');
const totalAmt = document.getElementById('totalAmt');

function render() {
  const cart = cartStore.getCart();
  if (!cart.length) {
    cartItems.innerHTML = '<div class="glass" style="padding:4rem; text-align:center; border-radius:12px;"><p style="font-size:1.25rem; letter-spacing:2px; color:#666; margin-bottom:2rem;">NO ASSETS DETECTED.</p><a href="/products.html" class="btn-cyber">Return to Grid</a></div>';
    document.getElementById('cartLayout').style.gridTemplateColumns = '1fr';
    document.getElementById('cartLayout').children[1].style.display = 'none';
    return;
  }
  
  document.getElementById('cartLayout').style.gridTemplateColumns = '2fr 1fr';
  document.getElementById('cartLayout').children[1].style.display = 'block';

  let sub = 0;
  cartItems.innerHTML = cart.map(item => {
    sub += item.price * item.quantity;
    return `
      <div class="glass" style="display:flex; align-items:center; gap:2rem; padding:1.5rem; margin-bottom:1rem; border-radius:8px;">
        <div style="width:100px; height:100px; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,0.5); border-radius:8px; border:1px solid rgba(255,255,255,0.05);">
          <img src="${item.thumbnail}" style="width:80%; object-fit:contain;">
        </div>
        <div style="flex:1">
          <p style="font-size:0.6rem; color:var(--neon-cyan); letter-spacing:2px; margin-bottom:0.25rem;">ID: ${item.sku}</p>
          <h3 style="font-weight:700; font-size:1.125rem; margin-bottom:0.25rem; text-transform:uppercase;">${item.title}</h3>
          <p style="color:var(--neon-pink); font-weight:700;">$${item.price}</p>
        </div>
        <div style="display:flex; align-items:center; border:1px solid rgba(255,255,255,0.1);">
          <button onclick="window.updateQty(${item.id}, ${item.quantity-1})" style="width:2rem; height:2.5rem; background:transparent; border:none; color:var(--text-main); cursor:pointer;">-</button>
          <span style="width:2rem; text-align:center; font-weight:700;">${item.quantity}</span>
          <button onclick="window.updateQty(${item.id}, ${item.quantity+1})" style="width:2rem; height:2.5rem; background:transparent; border:none; color:var(--text-main); cursor:pointer;">+</button>
        </div>
        <button onclick="window.removeItem(${item.id})" style="background:transparent; border:none; color:#ef4444; cursor:pointer; margin-left:1rem;"><i data-lucide="x-square"></i></button>
      </div>
    `;
  }).join('');
  lucide.createIcons();
  
  subTotal.textContent = `$${sub.toFixed(2)}`;
  totalAmt.textContent = `$${sub.toFixed(2)}`;
}

window.updateQty = (id, q) => { if(q>=1) { cartStore.updateQuantity(id, q); render(); }};
window.removeItem = id => { cartStore.removeFromCart(id); render(); };

document.addEventListener('DOMContentLoaded', render);
