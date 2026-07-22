import { useParams, Link } from "react-router-dom";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find((item) => item.id === parseInt(id));

  if (!product) {
    return (
      <div className="container mt-5 text-center">
        <h2>Product Not Found</h2>

        <Link to="/" className="btn btn-dark mt-3">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-5">

      <div className="row">

        <div className="col-md-6">
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">

          <h2>{product.name}</h2>

          <p className="badge bg-primary">
            {product.category}
          </p>

          <h3 className="text-success mt-3">
            ₹{product.price}
          </h3>

          <p className="mt-3">
            {product.description}
          </p>

          <Link to="/" className="btn btn-secondary">
            ← Back
          </Link>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;