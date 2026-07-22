import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home({ setCartCount }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Category List
  const categories = ["All", ...new Set(products.map((item) => item.category))];

  // Add To Cart
  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  // Search + Category Filter
  const filteredProducts = products.filter((product) => {
    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || product.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">
        React Product Store
      </h2>

      {/* Search */}
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search Product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category Filter */}
      <div className="mb-4">
        {categories.map((item) => (
          <button
            key={item}
            className={`btn me-2 mb-2 ${
              category === item
                ? "btn-dark"
                : "btn-outline-dark"
            }`}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Products */}
      <div className="row">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>

    </div>
  );
}

export default Home;