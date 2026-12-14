import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import products from "./data/products";
import "./App.css";

const categories = ["All", ...new Set(products.map((p) => p.category))];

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

// Demo login: the OTP is shown on screen, no SMS is sent
function Login({ onLogin }) {
  const [mobile, setMobile] = useState("");
  const [code, setCode] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const sendOtp = (e) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(mobile)) return setError("Enter a valid 10-digit mobile number.");
    setCode(String(Math.floor(100000 + Math.random() * 900000)));
    setOtp("");
    setError("");
  };

  const verify = (e) => {
    e.preventDefault();
    if (otp !== code) return setError("Wrong OTP. Check the code and try again.");
    onLogin(mobile);
  };

  const digits = (v) => v.replace(/\D/g, "");

  return (
    <form className="login" onSubmit={code ? verify : sendOtp}>
      <h2>{code ? "Enter OTP" : "Register or log in"}</h2>
      {code ? (
        <>
          <p>Demo OTP (no SMS is sent): <strong>{code}</strong></p>
          <input className="search" inputMode="numeric" maxLength={6} aria-label="OTP"
            placeholder="6-digit OTP" value={otp} onChange={(e) => setOtp(digits(e.target.value))} />
        </>
      ) : (
        <input className="search" type="tel" inputMode="numeric" maxLength={10} aria-label="Mobile number"
          placeholder="Mobile number" value={mobile} onChange={(e) => setMobile(digits(e.target.value))} />
      )}
      {error && <p className="error" role="alert">{error}</p>}
      <button className="add-btn">{code ? "Verify OTP" : "Send OTP"}</button>
      {code && (
        <button type="button" className="link-btn" onClick={() => { setCode(""); setError(""); }}>
          Change number
        </button>
      )}
    </form>
  );
}

function App() {
  const [cart, setCart] = useSaved("cart", []);
  const [user, setUser] = useSaved("user", null);
  const [theme, setTheme] = useSaved("theme", "light");
  const [page, setPage] = useState(window.location.hash);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const onHash = () => {
      setPage(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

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
        : [...prev, { ...product, qty: 1 }]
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

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const visibleProducts = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.trim().toLowerCase()) &&
      (category === "All" || p.category === category)
  );

  return (
    <>
      <Header
        cartCount={cartCount}
        theme={theme}
        onToggleTheme={toggleTheme}
        user={user}
        onLogout={() => setUser(null)}
        onCartClick={() => (window.location.hash = "cart")}
      />
      <main className="container">
        {!user ? (
          <Login onLogin={setUser} />
        ) : page === "#cart" ? (
          <Cart cart={cart} total={cartTotal} onChangeQty={handleChangeQty} onRemove={handleRemove} />
        ) : (
          <>
            <h2>All Products</h2>
            <input className="search" type="search" placeholder="Search products"
              value={search} onChange={(e) => setSearch(e.target.value)} />
            <div className="categories">
              {categories.map((name) => (
                <button key={name} className={name === category ? "chip active" : "chip"}
                  onClick={() => setCategory(name)}>
                  {name}
                </button>
              ))}
            </div>
            <ProductGrid products={visibleProducts} onAddToCart={handleAddToCart} />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}

export default App;
