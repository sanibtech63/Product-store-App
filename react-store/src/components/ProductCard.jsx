import { Link } from "react-router-dom";

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">

        <img
          src={product.image}
          alt={product.name}
          className="card-img-top"
          style={{ height: "220px", objectFit: "cover" }}
        />

        <div className="card-body d-flex flex-column">

          <h5 className="card-title">{product.name}</h5>

          <p className="text-muted mb-1">
            Category: {product.category}
          </p>

          <h4 className="text-success">
            ₹{product.price}
          </h4>

          <div className="mt-auto">

            <Link
              to={`/product/${product.id}`}
              className="btn btn-primary w-100 mb-2"
            >
              View Details
            </Link>

            <button
              className="btn btn-success w-100"
              onClick={onAddToCart}
            >
              Add to Cart
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductCard;