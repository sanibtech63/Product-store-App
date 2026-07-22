import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          🛒 Product Store
        </Link>

        <div className="ms-auto">
          <span className="badge bg-warning text-dark fs-6">
            Cart : {cartCount}
          </span>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;