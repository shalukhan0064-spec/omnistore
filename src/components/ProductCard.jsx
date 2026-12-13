function ProductCard({ product }) {
  const { title, price, category, image, onSale } = product;

  return (
    <div className="card">
      {onSale && <span className="badge">Sale</span>}
      <img src={image} alt={title} />
      <div className="card-body">
        <p className="category">{category}</p>
        <h3>{title}</h3>
        <p className="price">
          {price.toLocaleString("en-IN", { style: "currency", currency: "INR" })}
        </p>
      </div>
    </div>
  );
}

export default ProductCard;
