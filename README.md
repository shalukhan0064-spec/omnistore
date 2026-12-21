# 🛍️ OmniStore – Modern E-Commerce Platform

**OmniStore** is a modern, responsive e-commerce web application built with React.js and Vite. It provides an organized shopping experience with reusable components, context-based state management, and a clean user interface.

Developed as part of my **Week 4 Internship Project**, OmniStore demonstrates practical frontend development skills and modern React application architecture.

## 🚀 Project Overview

OmniStore is designed to simulate a modern online shopping platform where users can explore products, manage their shopping cart, maintain wishlists, manage account-related pages, and navigate through the shopping process.

The application follows a component-based architecture to keep the code organized, reusable, and maintainable.

## ✨ Key Features

- 🏠 **Home Page** – Modern shopping homepage.
- 🛍️ **Product Listing** – Organized product displays.
- 🔎 **Product Details** – Individual product information pages.
- 🛒 **Shopping Cart** – Dedicated cart management page.
- ❤️ **Wishlist** – Wishlist management.
- 🔐 **Authentication Interface** – Login page and authentication context.
- 📦 **Orders Management** – Orders and order success pages.
- 💳 **Checkout** – Dedicated checkout experience.
- 📍 **Address Management** – Address management page.
- 🌙 **Theme Toggle** – Theme management interface.
- ♻️ **Reusable Components** – Modular React architecture.
- 💾 **Local Storage Hook** – Custom hook for browser storage.
- 📱 **Responsive UI** – Designed for different screen sizes.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript (ES6+) | Application logic |
| Vite | Development and build tool |
| HTML5 | Application structure |
| CSS3 | Styling and layouts |
| React Context API | Global state management |
| Local Storage | Browser-side data persistence |
| npm | Package management |

## 📂 Project Structure

```text
OmniStore/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── CartBar.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Layout.jsx
│   │   ├── OrderSummary.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   └── ThemeToggle.jsx
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   ├── OrdersContext.jsx
│   │   ├── ThemeContext.jsx
│   │   └── WishlistContext.jsx
│   │
│   ├── data/
│   │   └── products.js
│   │
│   ├── hooks/
│   │   └── useLocalStorage.js
│   │
│   ├── pages/
│   │   ├── Addresses.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Orders.jsx
│   │   ├── OrderSuccess.jsx
│   │   ├── ProductDetail.jsx
│   │   └── Wishlist.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── utils.js
│
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to Project Folder

```bash
cd my
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start Development Server

```bash
npm run dev
```

### Step 5: Open in Browser

Open the local URL displayed in your terminal.

Usually:

```text
http://localhost:5173
```

## 🧩 Application Architecture

OmniStore uses a modular React architecture.

**Components:** Reusable UI elements for products, navigation, layouts, and order summaries.

**Context API:** Separate contexts for authentication, cart, orders, theme, and wishlist state.

**Pages:** Individual application screens for shopping, checkout, login, orders, and addresses.

**Custom Hooks:** Reusable logic for local storage management.

**Data:** Centralized product information.

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- React component development.
- Component reusability.
- React Context API.
- State management.
- Custom React hooks.
- Local storage integration.
- Project folder organization.
- Building multi-page web applications.
- Responsive UI development.

## 🔮 Future Enhancements

- Backend API integration.
- Secure user authentication.
- Real payment gateway integration.
- Product search and advanced filters.
- Admin dashboard.
- Inventory management.
- Real-time order tracking.
- Database integration.

## 👨‍💻 Developer

**Shalu Khan**

B.Tech – Computer Science and Engineering (AI & ML)

- GitHub: https://github.com/shalukhan0064-spec
- LinkedIn: https://www.linkedin.com/in/shalu-khan-802b61337/

## 📌 Internship Information

| Category | Details |
|---|---|
| Project | OmniStore |
| Week | Week 4 |
| Domain | Web Development |
| Frontend | React.js |
| Build Tool | Vite |
| Architecture | Component-Based React Application |

## 📄 License

Developed for educational and internship purposes.

---

⭐ If you find this project interesting, consider giving this repository a star!

**Thank you for exploring OmniStore!** 🛍️
