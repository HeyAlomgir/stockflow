// // Shared helpers for the interface.
// const $ = (selector) => document.querySelector(selector);

// // Escape user input before putting it into HTML (prevents XSS).
// const esc = (value) => String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
// const money = (n) => '৳' + n.toLocaleString('en-IN');
// const date = (iso) => new Date(iso).toLocaleString();

// const icon = (name) => `<i data-lucide="${name}" class="w-4 h-4"></i>`;
// // Turns <i data-lucide> tags into SVG icons. Call after changing the HTML.
// const drawIcons = () => window.lucide && lucide.createIcons();

// function toast(message, isError = false) {
//   if (!window.Toastify) return console.log(message);
//   Toastify({ text: message, duration: 3000, gravity: 'top', position: 'right',
//     style: { background: isError ? '#dc2626' : '#0f766e' } }).showToast();
// }

// // Product picture with name. A broken link falls back to a placeholder.
// const FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Crect width='48' height='48' fill='%23cbd5e1'/%3E%3C/svg%3E";
// const productCell = (name, image) => `<div class="flex items-center gap-3">
//   <img src="${esc(image || FALLBACK)}" alt="" class="w-12 h-12 rounded-lg object-cover" onerror="this.onerror=null;this.src=FALLBACK">
//   <span class="font-medium">${esc(name)}</span></div>`;

// const button = (action, id, name, label, style = '') =>
//   `<button class="btn btn-sm ${style}" data-action="${action}" data-id="${id}">${icon(name)} ${label}</button>`;

// const heading = (name, text) => `<h2 class="flex items-center gap-2 text-xl font-bold mt-8 mb-3">${icon(name)} ${text}</h2>`;

// function table(headers, rows) {
//   if (!rows.length) return '<div class="p-8 text-center border border-dashed border-base-300 rounded-box">Nothing to show yet.</div>';
//   return `<div class="overflow-x-auto bg-base-100 rounded-box shadow"><table class="table">
//     <thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
//     <tbody>${rows.map((r) => `<tr class="hover">${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// }

// // Opens a popup form. onSave returns an error message, or nothing on success.
// function openModal(title, fields, onSave) {
//   const modal = $('#modal');
//   modal.innerHTML = `<div class="modal-box"><h3 class="font-bold text-lg mb-3">${title}</h3>
//     <form class="flex flex-col gap-3">${fields}<p class="text-error" data-error></p>
//     <div class="modal-action"><button type="button" class="btn" data-close>Close</button>
//     <button class="btn btn-primary">${icon('check')} Confirm</button></div></form></div>`;
//   modal.querySelector('[data-close]').onclick = () => modal.close();
//   modal.querySelector('form').onsubmit = (event) => {
//     event.preventDefault();
//     const error = onSave(Object.fromEntries(new FormData(event.target)));
//     if (error) {
//       modal.querySelector('[data-error]').textContent = error;
//       return toast(error, true);
//     }
//     modal.close();
//     render();
//   };
//   modal.showModal();
//   drawIcons();
// }

// const field = (label, name, value = '', type = 'text', required = true) =>
//   `<label class="flex flex-col gap-1">${label}<input class="input input-bordered w-full" name="${name}" type="${type}" value="${esc(value)}" ${type === 'number' ? 'min="0" step="any"' : ''} ${required ? 'required' : ''}></label>`;

// const select = (label, name, options) =>
//   `<label class="flex flex-col gap-1">${label}<select class="select select-bordered w-full" name="${name}">${options}</select></label>`;

// // Save and show a success message.
// function commit(message) {
//   saveData();
//   toast(message);
// }
