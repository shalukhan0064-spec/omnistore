import { useState } from "react";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import products from "./data/products";
import "./App.css";

const categories = ["All", ...new Set(products.map((p) => p.category))];

function App() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        { id: product.id, title: product.title, price: product.price, qty: 1 },
      ];
    });
  };

  const handleChangeQty = (id, change) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + change } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemove = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Derived values: calculated on every render, never stored in state
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const visibleProducts = products.filter(
    (product) =>
      product.title.toLowerCase().includes(search.trim().toLowerCase()) &&
      (category === "All" || product.category === category)
  );

  return (
    <>
      <Header cartCount={cartCount} onCartClick={() => setShowCart(true)} />
      <main className="container">
        <h2>All Products</h2>

        <input
          className="search"
          type="search"
          placeholder="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="categories">
          {categories.map((name) => (
            <button
              key={name}
              className={name === category ? "chip active" : "chip"}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <ProductGrid products={visibleProducts} onAddToCart={handleAddToCart} />
      </main>
      <Footer />

      {showCart && (
        <Cart
          cart={cart}
          total={cartTotal}
          onChangeQty={handleChangeQty}
          onRemove={handleRemove}
          onClose={() => setShowCart(false)}
        />
      )}
    </>
  );
}

export default App;
