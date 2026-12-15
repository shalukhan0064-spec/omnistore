import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import ProductDetail from "./components/ProductDetail";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import Login from "./components/Login";
import PromoBanner from "./components/PromoBanner";
import { COUPONS } from "./utils";
import "./App.css";

const API = "https://dummyjson.com/products";

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function useSaved(key, fallback) {
  const [value, setValue] = useState(() => load(key, fallback));
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue];
}

function App() {
  const [cart, setCart] = useSaved("cart-v3", []);
  const [user, setUser] = useSaved("user", null);
  const [theme, setTheme] = useSaved("theme", "light");
  const [coupon, setCoupon] = useSaved("coupon", "");
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API}/categories`)
      .then((res) => (res.ok ? res.json() : []))
      .then(setCategories)
      .catch(() => {}); // the grid still works without the filter
  }, []);

  // Default list: first 30 products. A search or a category asks the API for those instead.
  useEffect(() => {
    let ignore = false;
    const q = search.trim();
    let url = `${API}?limit=30`;
    if (q) url = `${API}/search?q=${encodeURIComponent(q)}&limit=0`;
    else if (category !== "All") url = `${API}/category/${category}`;

    setLoading(true);
    setError("");
    const timer = setTimeout(() => {
      fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error();
          return res.json();
        })
        .then((data) => !ignore && setProducts(data.products))
        .catch(() => !ignore && setError("Couldn't load products. Check your connection and reload."))
        .finally(() => !ignore && setLoading(false));
    }, q ? 300 : 0); // small pause while the person is still typing
    return () => { ignore = true; clearTimeout(timer); };
  }, [search, category]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Circular reveal animation where the browser supports it
  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    const apply = () => {
      flushSync(() => setTheme(next));
      document.documentElement.dataset.theme = next;
    };
    if (document.startViewTransition) document.startViewTransition(apply);
    else apply();
  };

  const handleAddToCart = (product) => {
    setCart((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item))
        : [...prev, { ...product, image: product.thumbnail, qty: 1 }]
    );
  };

  const handleChangeQty = (id, change) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + change } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemove = (id) => setCart((prev) => prev.filter((item) => item.id !== id));

  const applyCoupon = (raw) => {
    const code = raw.trim().toUpperCase();
    if (!COUPONS[code]) return false;
    setCoupon(code);
    return true;
  };

  const percent = COUPONS[coupon] || 0;
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = (subtotal * percent) / 100;
  const total = subtotal - discount;

  // The API already returns the right products. If a search and a category are both
  // chosen, keep only the products of that category.
  const visibleProducts =
    category === "All" ? products : products.filter((p) => p.category === category);

  const home = (
    <>
      <PromoBanner />
      <h2>All Products</h2>
      <input className="search" type="search" placeholder="Search products, brands or categories"
        value={search} onChange={(e) => { setSearch(e.target.value); setCategory("All"); }} />
      <select className="search" aria-label="Category" value={category}
        onChange={(e) => setCategory(e.target.value)}>
        <option value="All">All categories</option>
        {categories.map((c) => (
          <option key={c.slug} value={c.slug}>{c.name}</option>
        ))}
      </select>
      {loading ? (
        <p className="no-results">Loading products...</p>
      ) : error ? (
        <p className="no-results error" role="alert">{error}</p>
      ) : (
        <ProductGrid products={visibleProducts} onAddToCart={handleAddToCart} />
      )}
    </>
  );

  return (
    <>
      <Header
        cartCount={cartCount}
        theme={theme}
        onToggleTheme={toggleTheme}
        user={user}
        onLogout={() => setUser(null)}
        onCartClick={() => navigate("/cart")}
      />
      <main className="container">
        {!user ? (
          <Login onLogin={setUser} />
        ) : (
          <Routes>
            <Route path="/" element={home} />
            <Route path="/product/:id" element={<ProductDetail onAddToCart={handleAddToCart} />} />
            <Route path="/cart" element={
              <Cart
                cart={cart}
                subtotal={subtotal}
                discount={discount}
                total={total}
                coupon={coupon}
                percent={percent}
                onApplyCoupon={applyCoupon}
                onRemoveCoupon={() => setCoupon("")}
                onChangeQty={handleChangeQty}
                onRemove={handleRemove}
              />
            } />
            <Route path="*" element={
              <div className="no-results">
                <h2>404: Page not found</h2>
                <Link to="/">Go to the home page</Link>
              </div>
            } />
          </Routes>
        )}
      </main>
      <Footer />
    </>
  );
}

export default App;
