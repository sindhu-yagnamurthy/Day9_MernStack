import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>E-Commerce CRUD</h2>

      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/users">Users</Link>
        <Link to="/products">Products</Link>
        <Link to="/orders">Orders</Link>
      </div>
    </nav>
  );
}

export default Navbar;