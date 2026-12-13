import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";
import products from "./data/products";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <main className="container">
        <h2>All Products</h2>
        <ProductGrid products={products} />
      </main>
      <Footer />
    </>
  );
}

export default App;
