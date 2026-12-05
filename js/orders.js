// const orderFilter = { search: '', status: '' };
// // Allowed status changes. Completed can only be cancelled, never go back to Pending.
// const BADGE = { Pending: 'badge-warning', Completed: 'badge-success', Cancelled: 'badge-error' };
// const NEXT = { Pending: ['Completed', 'Cancelled'], Completed: ['Cancelled'], Cancelled: [] };

// function orderRows() {
//   const list = db.orders.filter((o) =>
//     `${o.number} ${o.customer}`.toLowerCase().includes(orderFilter.search.toLowerCase()) &&
//     (!orderFilter.status || o.status === orderFilter.status));
//   return table(['Order', 'Product', 'Customer', 'Total', 'Status', 'Actions'], list.map((o) => [
//     o.number, productCell(o.items[0].name, findProduct(o.items[0].productId)?.image), esc(o.customer), money(o.total),
//     `<span class="badge ${BADGE[o.status]}">${o.status}</span>`,
//     `<div class="flex gap-2">${button('viewOrder', o.id, 'eye', 'Details')}${NEXT[o.status].map((s) => s === 'Cancelled'
//       ? button('cancelOrder', o.id, 'x', 'Cancel', 'btn-error')
//       : button('completeOrder', o.id, 'check', 'Complete', 'btn-success')).join('')}</div>`]));
// }

// function ordersView() {
//   return `<div class="flex flex-wrap gap-2 mb-4">
//     ${button('addOrder', '', 'plus', 'Create order', 'btn-primary')}
//     <input class="input input-bordered input-sm" data-filter="search" placeholder="Search order no. or customer" value="${esc(orderFilter.search)}">
//     <select class="select select-bordered select-sm" data-filter="status">${['', 'Pending', 'Completed', 'Cancelled'].map((s) => `<option value="${s}" ${s === orderFilter.status ? 'selected' : ''}>${s || 'All statuses'}</option>`).join('')}</select>
//   </div><div id="list">${orderRows()}</div>`;
// }

// function createOrder(customer, productId, qty) {
//   const product = db.products.find((p) => p.id === productId);
//   if (!customer) return 'Customer name is required.';
//   if (!product) return 'Select a product.';
//   if (!Number.isInteger(qty) || qty < 1) return 'Quantity must be a whole number, 1 or more.';
//   if (qty > product.stock) return `Not enough stock. Available: ${product.stock}`;
//   const number = '#' + db.nextOrder++;
//   changeStock(product, -qty, `Order ${number}`);
//   db.orders.unshift({
//     id: newId(), number, customer, status: 'Pending', time: new Date().toISOString(),
//     items: [{ productId, name: product.name, price: product.price, qty }], total: product.price * qty
//   });
//   logActivity(`Order created: ${number} for ${customer}`);
//   commit('Order created.');
// }

// function addOrder() {
//   if (!db.products.length) return toast('Add a product first.', true);
//   const options = db.products.map((p) => `<option value="${p.id}">${esc(p.name)} - ${money(p.price)} (${p.stock} left)</option>`).join('');
//   openModal('Create order', field('Customer name', 'customer') + select('Product', 'product', options) + field('Quantity', 'qty', 1, 'number'),
//     (form) => createOrder(form.customer.trim(), form.product, Number(form.qty)));
// }

// function updateStatus(order, status) {
//   if (!NEXT[order.status].includes(status)) return `Cannot change ${order.status} to ${status}.`;
//   if (status === 'Cancelled') {
//     // Runs only once, because a Cancelled order has no allowed next status.
//     order.items.forEach((item) => {
//       const product = db.products.find((p) => p.id === item.productId);
//       if (product) changeStock(product, item.qty, `Cancelled ${order.number}`);
//     });
//   }
//   order.status = status;
//   logActivity(status === 'Cancelled' ? `Order cancelled: ${order.number}` : `Order status changed: ${order.number} is ${status}`);
//   commit(`Order ${status.toLowerCase()}.`);
// }

// const findOrder = (id) => db.orders.find((o) => o.id === id);

// function completeOrder(id) {
//   const error = updateStatus(findOrder(id), 'Completed');
//   if (error) toast(error, true);
//   render();
// }

// function cancelOrder(id) {
//   const order = findOrder(id);
//   openModal('Cancel order', `<p>Cancel order ${order.number} and restore its stock?</p>`, () => updateStatus(order, 'Cancelled'));
// }

// function viewOrder(id) {
//   const o = findOrder(id);
//   openModal(`Order ${o.number}`, `<p>Customer: ${esc(o.customer)}<br>Date: ${date(o.time)}<br>Status: ${o.status}</p>
//     ${table(['Product', 'Qty', 'Price'], o.items.map((i) => [productCell(i.name, findProduct(i.productId)?.image), i.qty, money(i.price)]))}<p><b>Total: ${money(o.total)}</b></p>`, () => {});
// }
