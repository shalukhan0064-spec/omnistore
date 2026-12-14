import { formatPrice } from "../utils";

function ProductCard({ product, onAddToCart }) {
  const { title, price, category, image, onSale } = product;

  return (
    <div className="card">
      {onSale && <span className="badge">Sale</span>}
      <img src={image} alt={title} />
      <div className="card-body">
        <p className="category">{category}</p>
        <h3>{title}</h3>
        <p className="price">{formatPrice(price)}</p>
        <button className="add-btn" onClick={() => onAddToCart(product)}>
          Add to cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
