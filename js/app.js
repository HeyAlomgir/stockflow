// Entry point: routing and events.
const pages = { dashboard: dashboardView, products: productsView, inventory: inventoryView, orders: ordersView, activity: activityView };
const actions = { addProduct: () => productForm(), editProduct: (id) => productForm(db.products.find((p) => p.id === id)), deleteProduct, exportCsv, adjustStock, setThreshold, addOrder, completeOrder, cancelOrder, viewOrder };

const currentPage = () => (Object.hasOwn(pages, location.hash.slice(1)) ? location.hash.slice(1) : 'dashboard');

function render() {
  const page = currentPage();
  $('#view').innerHTML = pages[page]();

  // Highlight the tab we are currently on.
  document.querySelectorAll('#nav a').forEach((link) => {
    const active = link.hash === '#' + page;
    link.classList.toggle('btn-primary', active);
    link.classList.toggle('btn-ghost', !active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  drawIcons();
}
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (button) actions[button.dataset.action](button.dataset.id);
});

// Search, filter and sort: redraw only the list so the input keeps focus.
document.addEventListener('input', (event) => {
  const key = event.target.dataset.filter;
  if (!key) return;
  const isProducts = currentPage() === 'products';
  (isProducts ? productFilter : orderFilter)[key] = event.target.value;
  $('#list').innerHTML = isProducts ? productRows() : orderRows();
  drawIcons();
});

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('stockflow-theme', theme);
}
$('#theme').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
setTheme(localStorage.getItem('stockflow-theme') || 'light');

window.addEventListener('hashchange', render);

async function init() {
  try {
    await seedProducts();
  } catch (error) {
    toast('Could not load products.json. Use Live Server.', true);
  }
  render();
}

init();


// Mobile and tablet menu toggle
function setMenu(open) {
  $('#nav').classList.toggle('hidden', !open);
  $('#nav').classList.toggle('flex', open);
  $('#menu').setAttribute('aria-expanded', open);
  $('#menu').innerHTML = `<i data-lucide="${open ? 'x' : 'menu'}" class="w-5 h-5"></i>`;
  drawIcons();
}

$('#menu').onclick = () => setMenu($('#nav').classList.contains('hidden'));
window.addEventListener('hashchange', () => setMenu(false));
