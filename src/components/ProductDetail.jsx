import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { formatPrice } from "../utils";

function ProductDetail({ onAddToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    setProduct(null);
    setError("");
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error(res.status === 404 ? "Product not found." : "");
        return res.json();
      })
      .then((data) => !ignore && setProduct(data))
      .catch((e) => !ignore && setError(e.message || "Couldn't load this product."));
    return () => { ignore = true; };
  }, [id]);

  if (error) {
    return (
      <div className="no-results">
        <p className="error" role="alert">{error}</p>
        <Link to="/">Back to products</Link>
      </div>
    );
  }
  if (!product) return <p className="no-results">Loading product...</p>;

  return (
    <article className="detail">
      <Link className="back" to="/">← Back to products</Link>
      <div className="gallery">
        {product.images.map((src) => (
          <img key={src} src={src} alt={product.title} />
        ))}
      </div>
      <h2>{product.title}</h2>
      <p>⭐ {product.rating} out of 5</p>
      <p className="price">{formatPrice(product.price)}</p>
      <p>{product.description}</p>
      <button className="add-btn" onClick={() => onAddToCart(product)}>Add to cart</button>
    </article>
  );
}

export default ProductDetail;
