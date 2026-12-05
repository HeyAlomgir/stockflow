# StockFlow - Smart Inventory & Order Management System

An internal admin panel for a fictional e-commerce business to manage products, inventory and customer orders.

**Live Demo:** https://stockflow-alomgir.vercel.app/

## Tech Stack
HTML5, CSS3, vanilla JavaScript (ES6+), LocalStorage, Tailwind CSS, daisyUI, Lucide icons, Toastify.

## Setup
1. Clone or download this repository.
2. Open the folder in VS Code.
3. Install the **Live Server** extension.
4. Right click `index.html` and choose **Open with Live Server**.

Live Server is needed to fetch `data/products.json`. An internet connection is needed for the CDN libraries and product images.

## Features
- **Dashboard:** totals, revenue, low-stock alerts, order status, stock by category, recent orders, top-selling products
- **Products:** add, edit, delete, search, category filter, price and stock sorting, validation
- **Inventory:** increase or decrease stock, low-stock thresholds, stock history
- **Orders:** create, view details, search, filter, complete, cancel
- **Activity log:** important actions with timestamps
- **Extras:** dark mode, CSV export, 30 sample products, responsive navbar

## Project Structure
```
├── index.html
├── css/style.css
├── data/products.json     sample products
└── js/
    ├── storage.js         data and LocalStorage
    ├── ui.js              shared UI helpers
    ├── dashboard.js
    ├── products.js
    ├── inventory.js
    ├── orders.js
    ├── activity.js
    └── app.js             routing and events
```

## Business Rules
- Creating an order reduces stock.
- An order is rejected if stock is not enough.
- Cancelling an order restores its stock only once.
- A completed order cannot go back to Pending.
- Stock can never be negative.
- Revenue counts Completed orders only.
- Each order contains one product.
- A product with pending orders cannot be deleted.

## Reset Data
Run this in the browser console. It deletes all saved data and reloads the sample products.
```js
localStorage.removeItem('stockflow-v2'); location.reload();
```

## Screenshots
![Dashboard](screenshots/dashboard.png)
![Products](screenshots/products.png)
![Inventory](screenshots/inventory.png)
![Orders](screenshots/orders.png)
![Activity Log](screenshots/activity.png)
![Mobile View](screenshots/mobile.png)

## AI Usage
See [AI_USAGE.md](AI_USAGE.md).