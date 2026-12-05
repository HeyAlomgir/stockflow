const stockState = (p) => {
  if (p.stock === 0) return '<span class="badge badge-error whitespace-nowrap">Out of stock</span>';
  if (p.stock <= p.threshold) return '<span class="badge badge-warning whitespace-nowrap">Low stock</span>';
  return '<span class="badge badge-success whitespace-nowrap">In stock</span>';
};

const statCard = ([name, label, value]) => `<div class="stat bg-base-100 rounded-box shadow">
  <div class="stat-figure text-primary"><i data-lucide="${name}" class="w-8 h-8"></i></div>
  <div class="stat-title">${label}</div><div class="stat-value text-2xl">${value}</div></div>`;

const bars = (list, total) => `<div class="grid gap-4 grid-cols-2 lg:grid-cols-4">${list.map(([name, count]) => {
  const percent = total ? Math.round((count / total) * 100) : 0;
  return `<div class="card bg-base-100 shadow p-5 flex flex-col items-center gap-3">
    <div class="radial-progress text-primary" style="--value:${percent}; --size:6rem; --thickness:0.6rem;" role="progressbar">${percent}%</div>
    <div class="font-semibold">${esc(name)}</div>
    <div class="badge badge-ghost">${count}</div>
  </div>`;
}).join('')}</div>`;

const findProduct = (id) => db.products.find((p) => p.id === id);

function dashboardView() {
  const byStatus = (s) => db.orders.filter((o) => o.status === s);
  const sum = (list) => list.reduce((total, o) => total + o.total, 0);
  const units = db.products.reduce((t, p) => t + p.stock, 0);
  const value = db.products.reduce((t, p) => t + p.stock * p.price, 0);
  const low = db.products.filter((p) => p.stock <= p.threshold);
  const out = db.products.filter((p) => p.stock === 0).length;
  const categories = {};
  db.products.forEach((p) => (categories[p.category] = (categories[p.category] || 0) + p.stock));
  const sold = {};
  db.orders.filter((o) => o.status !== 'Cancelled').forEach((o) =>
    o.items.forEach((i) => (sold[i.productId] = { name: i.name, qty: (sold[i.productId]?.qty || 0) + i.qty })));
  const top = Object.entries(sold).sort((a, b) => b[1].qty - a[1].qty).slice(0, 5);

  const cards = [
    ['package', 'Total products', db.products.length], ['shopping-cart', 'Total orders', db.orders.length],
    ['wallet', 'Revenue', money(sum(byStatus('Completed')))], ['clock', 'Pending value', money(sum(byStatus('Pending')))],
    ['boxes', 'Units in stock', units], ['banknote', 'Inventory value', money(value)],
    ['triangle-alert', 'Low stock', low.length - out], ['circle-x', 'Out of stock', out]];

  return `<div class="flex flex-wrap gap-2 mb-4">
      ${button('addProduct', '', 'plus', 'Add product', 'btn-primary')}
      ${button('addOrder', '', 'shopping-cart', 'Create order', 'btn-secondary')}
      ${button('exportCsv', '', 'download', 'Export CSV')}</div>
    <div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">${cards.map(statCard).join('')}</div>
    ${heading('bell', 'Low-stock alerts')}<div class="max-h-96 overflow-auto">${table(['Product', 'Stock', 'Status', 'Action'], low.map((p) =>
      [productCell(p.name, p.image), p.stock, stockState(p), button('adjustStock', p.id, 'plus', 'Restock')]))}</div>
    ${heading('chart-bar', 'Order status')}${bars(['Pending', 'Completed', 'Cancelled'].map((s) => [s, byStatus(s).length]), db.orders.length)}
    ${heading('layers', 'Stock by category')}${bars(Object.entries(categories), units)}
    ${heading('receipt', 'Recent orders')}${table(['Order', 'Customer', 'Total', 'Status'], db.orders.slice(0, 5).map((o) => [o.number, esc(o.customer), money(o.total), o.status]))}
    ${heading('trophy', 'Top-selling products')}${table(['Product', 'Units sold'], top.map(([id, s]) => [productCell(s.name, findProduct(id)?.image), s.qty]))}
    ${heading('history', 'Recent activity')}${table(['Time', 'Description'], db.activities.slice(0, 5).map((a) => [date(a.time), esc(a.description)]))}`;
}
