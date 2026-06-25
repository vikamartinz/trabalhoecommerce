// Marca link ativo na nav
function setActive() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav ul a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === page);
  });
}

// Toast
function toast(msg) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3000);
}

// Botões de carrinho
function initCart() {
  document.querySelectorAll('.btn-sm').forEach(btn => {
    btn.addEventListener('click', () => toast('✓ Adicionado ao carrinho!'));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setActive();
  initCart();
});
