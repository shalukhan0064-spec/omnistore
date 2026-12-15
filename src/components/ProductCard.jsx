import { Link } from "react-router-dom";
import { formatPrice } from "../utils";

function ProductCard({ product, onAddToCart }) {
  const { id, title, price, category, thumbnail } = product;

  return (
    <div className="card">
      <Link className="card-link" to={`/product/${id}`}>
        <img src={thumbnail} alt={title} />
      </Link>
      <div className="card-body">
        <p className="category">{category}</p>
        <h3><Link className="card-link" to={`/product/${id}`}>{title}</Link></h3>
        <p className="price">{formatPrice(price)}</p>
        <button className="add-btn" onClick={() => onAddToCart(product)}>
          Add to cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
