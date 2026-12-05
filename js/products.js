// const productFilter = { search: '', category: '', sort: '' };

// function productRows() {
//   const { search, category, sort } = productFilter;
//   const list = db.products.filter((p) =>
//     (p.name + p.sku).toLowerCase().includes(search.toLowerCase()) && (!category || p.category === category));
//   if (sort) {
//     const [key, direction] = sort.split('-');
//     list.sort((a, b) => (direction === 'asc' ? a[key] - b[key] : b[key] - a[key]));
//   }
//   return table(['Product', 'SKU', 'Category', 'Price', 'Stock', 'Actions'], list.map((p) => [
//     productCell(p.name, p.image), esc(p.sku), esc(p.category), money(p.price), p.stock,
//     `<div class="flex gap-2">${button('editProduct', p.id, 'pencil', 'Edit')}${button('deleteProduct', p.id, 'trash-2', 'Delete', 'btn-error')}</div>`]));
// }

// function productsView() {
//   const categories = [...new Set(db.products.map((p) => p.category))];
//   if (!categories.includes(productFilter.category)) productFilter.category = '';
//   const option = (value, text, selected) => `<option value="${esc(value)}" ${value === selected ? 'selected' : ''}>${esc(text)}</option>`;
//   return `<div class="flex flex-wrap gap-2 mb-4">
//     ${button('addProduct', '', 'plus', 'Add product', 'btn-primary')}
//     <input class="input input-bordered input-sm" data-filter="search" placeholder="Search name or SKU" value="${esc(productFilter.search)}">
//     <select class="select select-bordered select-sm" data-filter="category">${option('', 'All categories', productFilter.category)}${categories.map((c) => option(c, c, productFilter.category)).join('')}</select>
//     <select class="select select-bordered select-sm" data-filter="sort">${[['', 'No sorting'], ['price-asc', 'Price: low to high'], ['price-desc', 'Price: high to low'], ['stock-asc', 'Stock: low to high'], ['stock-desc', 'Stock: high to low']].map(([v, t]) => option(v, t, productFilter.sort)).join('')}</select>
//     ${button('exportCsv', '', 'download', 'Export CSV')}
//   </div><div id="list">${productRows()}</div>`;
// }

// function validateProduct(data, id) {
//   if (!data.name || !data.sku || !data.category) return 'Name, SKU and category are required.';
//   if (!(data.price > 0)) return 'Price must be greater than 0.';
//   if (!Number.isInteger(data.stock) || data.stock < 0) return 'Stock must be a whole number, 0 or more.';
//   if (!Number.isInteger(data.threshold) || data.threshold < 0) return 'Threshold must be a whole number, 0 or more.';
//   if (db.products.some((p) => p.id !== id && p.sku.toLowerCase() === data.sku.toLowerCase())) return 'SKU already exists.';
// }

// function productForm(product) {
//   const p = product || {};
//   // Stock is set only on creation. Later changes go through Inventory so history stays correct.
//   const fields = field('Name', 'name', p.name) + field('SKU', 'sku', p.sku) + field('Category', 'category', p.category) +
//     field('Price', 'price', p.price, 'number') + (product ? '' : field('Opening stock', 'stock', 0, 'number')) +
//     field('Low-stock threshold', 'threshold', p.threshold ?? 5, 'number') +
//     field('Image link (optional)', 'image', p.image || '', 'url', false);
//   openModal(product ? 'Edit product' : 'Add product', fields, (form) => {
//     const data = {
//       name: form.name.trim(), sku: form.sku.trim().toUpperCase(), category: form.category.trim(),
//       price: Number(form.price), stock: product ? product.stock : Number(form.stock), threshold: Number(form.threshold), image: form.image.trim()
//     };
//     const error = validateProduct(data, p.id);
//     if (error) return error;
//     if (product) Object.assign(product, data);
//     else db.products.push({ id: newId(), ...data });
//     logActivity(`Product ${product ? 'updated' : 'created'}: ${data.name}`);
//     commit('Product saved.');
//   });
// }

// function deleteProduct(id) {
//   const product = db.products.find((p) => p.id === id);
//   if (db.orders.some((o) => o.status === 'Pending' && o.items.some((i) => i.productId === id))) {
//     return toast('This product has pending orders. Complete or cancel them first.', true);
//   }
//   openModal('Delete product', `<p>Delete ${esc(product.name)}? This cannot be undone.</p>`, () => {
//     db.products = db.products.filter((p) => p.id !== id);
//     logActivity(`Product deleted: ${product.name}`);
//     commit('Product deleted.');
//   });
// }

// function exportCsv() {
//   // Quote every cell; prefix formula characters so spreadsheets do not execute them.
//   const cell = (v) => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
//   const rows = [['Name', 'SKU', 'Category', 'Price', 'Stock', 'Threshold'],
//     ...db.products.map((p) => [p.name, p.sku, p.category, p.price, p.stock, p.threshold])];
//   const link = document.createElement('a');
//   link.href = URL.createObjectURL(new Blob([rows.map((r) => r.map(cell).join(',')).join('\n')], { type: 'text/csv' }));
//   link.download = 'products.csv';
//   link.click();
//   URL.revokeObjectURL(link.href);
// }
