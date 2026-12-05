// function inventoryView() {
//   const stock = db.products.map((p) => [productCell(p.name, p.image), p.stock, p.threshold, stockState(p),
//     `<div class="flex gap-2">${button('adjustStock', p.id, 'arrow-up-down', 'Adjust', 'btn-primary')}${button('setThreshold', p.id, 'settings', 'Threshold')}</div>`]);
//   const history = db.history.map((h) => [date(h.time), esc(h.product), h.change > 0 ? '+' + h.change : h.change, h.stock, esc(h.reason)]);
//   return `${heading('warehouse', 'Current stock')}${table(['Product', 'Stock', 'Threshold', 'Status', 'Actions'], stock)}
//     ${heading('history', 'Stock history')}${table(['Time', 'Product', 'Change', 'New stock', 'Reason'], history)}`;
// }

// // The only function allowed to change stock.
// function changeStock(product, change, reason) {
//   if (!Number.isInteger(change) || change === 0) return 'Quantity must be a non-zero whole number.';
//   if (product.stock + change < 0) return 'Stock cannot become negative.';
//   product.stock += change;
//   db.history.unshift({ product: product.name, change, stock: product.stock, reason, time: new Date().toISOString() });
// }

// function adjustStock(id) {
//   const product = db.products.find((p) => p.id === id);
//   const fields = select('Type', 'type', '<option value="1">Increase</option><option value="-1">Decrease</option>') +
//     field('Quantity', 'qty', 1, 'number') + field('Reason', 'reason');
//   openModal(`Adjust stock: ${esc(product.name)}`, fields, (form) => {
//     const qty = Number(form.qty);
//     if (!(qty > 0)) return 'Quantity must be greater than 0.';
//     const error = changeStock(product, qty * Number(form.type), form.reason.trim() || 'Manual adjustment');
//     if (error) return error;
//     logActivity(`Inventory adjusted: ${product.name} is now ${product.stock}`);
//     commit('Stock updated.');
//   });
// }

// function setThreshold(id) {
//   const product = db.products.find((p) => p.id === id);
//   openModal('Low-stock threshold', field('Threshold', 'threshold', product.threshold, 'number'), (form) => {
//     const value = Number(form.threshold);
//     if (!Number.isInteger(value) || value < 0) return 'Enter a whole number, 0 or more.';
//     product.threshold = value;
//     logActivity(`Product updated: ${product.name} threshold set to ${value}`);
//     commit('Threshold updated.');
//   });
// }
