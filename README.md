OmniStore – Week 3: API Data and Routing

Live site: https://shalukhan0064-spec.github.io/omnistore/

Overview

OmniStore now loads real products from the free DummyJSON API instead of a local file, and every product has its own page, built with React Router.

Features
Products fetched with fetch inside useEffect and stored in state
"Loading products..." message and a friendly error message if a request fails
Product detail page at /product/:id with images, rating, description and Add to cart
Category filter using https://dummyjson.com/products/categories (stretch goal)
404 "Page not found" route
Cart with quantity +/-, remove and total (kept from Week 2)
Light and dark mode with animation
Demo mobile + OTP login (the OTP is shown on screen, no SMS is sent)
What I learned
Fetching data in useEffect with loading and error state
Checking response.ok before calling response.json()
Client-side routing with Routes, Route, Link and useParams
Using HashRouter so page refreshes work on GitHub Pages
Run it
bash
npm install
npm run dev
Structure
src/
  components/ Header, ProductGrid, ProductCard, ProductDetail, Cart, Footer
  App.jsx  main.jsx  utils.js  App.css
Tech

React, Vite, React Router, DummyJSON API, GitHub Pages (GitHub Actions)
