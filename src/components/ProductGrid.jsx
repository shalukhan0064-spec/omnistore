import ProductCard from "./ProductCard";

function ProductGrid({ products, onAddToCart }) {
  if (products.length === 0) {
    return <p className="no-results">No products found</p>;
  }

  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

export default ProductGrid;
