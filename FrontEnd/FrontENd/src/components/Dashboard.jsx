import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Dashboard</h1>

      <div className="cards">
        <div
          className="card"
          onClick={() => navigate("/users")}
        >
          <h2>Users</h2>
          <p>Manage Users</p>
        </div>

        <div
          className="card"
          onClick={() => navigate("/products")}
        >
          <h2>Products</h2>
          <p>Manage Products</p>
        </div>

        <div
          className="card"
          onClick={() => navigate("/orders")}
        >
          <h2>Orders</h2>
          <p>Manage Orders</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;