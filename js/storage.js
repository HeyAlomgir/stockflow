// Data layer: everything that touches LocalStorage lives here.
const KEY = 'stockflow-v2';

const emptyData = () => ({ products: [], orders: [], history: [], activities: [], nextOrder: 1001 });

function loadData() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || emptyData();
  } catch (error) {
    return emptyData();
  }
}

let db = loadData();

function saveData() {
  localStorage.setItem(KEY, JSON.stringify(db));
}

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

function logActivity(description) {
  db.activities.unshift({ description, time: new Date().toISOString() });
}

// True only when nothing has been saved yet.
const isFirstVisit = !localStorage.getItem(KEY);

async function seedProducts() {
  const response = await fetch('data/products.json', { cache: 'no-store' });
  if (!response.ok) throw new Error('Could not load products.json');
  const list = await response.json();

  if (isFirstVisit) {
    db.products = list;
  } else {
    // Replace only missing or placeholder images. Orders and stock stay unchanged.
    db.products.forEach((product) => {
      const fresh = list.find((item) => item.id === product.id && item.sku === product.sku);
      if (fresh && (!product.image || product.image.includes('placehold.co'))) {
        product.image = fresh.image;
      }
    });
  }
  saveData();
}
