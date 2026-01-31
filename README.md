# NextGen Academy Projects

This repository contains all my code and projects completed during my time at NextGen Academy.

## Project Structure

```
NextGenAcad/
├── week1/          # HTML & CSS Fundamentals
├── week2/          # Responsive Design & JavaScript
├── week3/          # Angular Product Cart Application
└── week4/          # (Future assignments)
```

---

## Week 1: HTML & CSS with Flexbox

**Objective:** Learn HTML/CSS fundamentals and Flexbox layout.

**Tasks:**
- Research Flexbox and understand how it works
- Create a simple website using HTML & CSS
- Apply Flexbox in the layout
- Style the page using CSS

**How to Run:**
1. Navigate to the `week1` folder
2. Open `index.html` in your browser

---

## Week 2: Responsive Navigation & Product Cards

**Objective:** Build responsive layouts and add JavaScript interactivity.

**Tasks:**
- Create a responsive navigation bar (mobile & desktop)
- Build a product card grid using CSS Grid
- Implement responsive breakpoints for different screen sizes
- Add JavaScript click events to product cards

**How to Run:**
1. Navigate to the `week2` folder
2. Open `index.html` in your browser

---

## Week 3: Angular Product Cart Application

**Objective:** Build a full-featured product catalog with shopping cart functionality using Angular.

**Features:**
- Product listing with search functionality
- Product detail pages with routing
- Shopping cart with add/remove functionality
- Responsive design
- JSON Server API for product data

**Tech Stack:**
- Angular 19
- TypeScript
- SCSS
- JSON Server (mock API)

### How to Run

**Prerequisites:**
- Node.js (v18 or higher)
- npm

**Installation:**
```bash
cd week3/product-cart
npm install
```

**Start the Application:**

You need to run two servers:

1. **Start the API server** (Terminal 1):
```bash
cd week3/product-cart
npx json-server --watch db.json --port 3000
```

2. **Start the Angular dev server** (Terminal 2):
```bash
cd week3/product-cart
npm start
```

3. Open your browser and navigate to: `http://localhost:4200`

**Available Routes:**
- `/products` - Product listing page
- `/products/:id` - Product detail page
- `/products/new` - Add new product form
- `/cart` - Shopping cart

---

## Week 4

*(Coming soon)*

---

## Author

NextGen Academy Student
