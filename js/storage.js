// // Data layer: everything that touches LocalStorage lives here.
// const KEY = 'stockflow-v2';

// const emptyData = () => ({ products: [], orders: [], history: [], activities: [], nextOrder: 1001 });

// function loadData() {
//   try {
//     return JSON.parse(localStorage.getItem(KEY)) || emptyData();
//   } catch (error) {
//     return emptyData();
//   }
// }

// let db = loadData();

// function saveData() {
//   localStorage.setItem(KEY, JSON.stringify(db));
// }

// const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// function logActivity(description) {
//   db.activities.unshift({ description, time: new Date().toISOString() });
// }

// // True only when nothing has been saved yet.
// const isFirstVisit = !localStorage.getItem(KEY);

// async function seedProducts() {
//   if (!isFirstVisit) return;
//   const response = await fetch('data/products.json');
//   if (!response.ok) throw new Error('Could not load products.json');
//   db.products = await response.json();
//   saveData();
// }
