import { useEffect, useState } from "react";
import {
  getOrders,
  createOrder,
  updateOrder,
  deleteOrder,
} from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    customerName: "",
    productName: "",
    quantity: "",
  });

  const fetchOrders = async () => {
    try {
      const res = await getOrders();
      setOrders(res.data.data);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    console.log("Sending:", form);

    const res = editingId
      ? await updateOrder(editingId, form)
      : await createOrder(form);

    console.log("Success:", res.data);

    setForm({
      customerName: "",
      productName: "",
      quantity: "",
    });

    setEditingId(null);

    await fetchOrders();
  } catch (err) {
    console.log("Backend Error:", err.response?.data);
    console.log(err);
  }
};

  const handleEdit = (order) => {
    setForm({
      customerName: order.customerName,
      productName: order.productName,
      quantity: order.quantity,
    });

    setEditingId(order._id);
  };

  const handleDelete = async (id) => {
    try {
      await deleteOrder(id);
      await fetchOrders();
    } catch (error) {
      console.error("Error deleting order:", error);
    }
  };

  return (
    <div className="container">
      <h2>Orders</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Customer Name"
          value={form.customerName}
          onChange={(e) =>
            setForm({
              ...form,
              customerName: e.target.value,
            })
          }
          required
        />

        <input
          type="text"
          placeholder="Product Name"
          value={form.productName}
          onChange={(e) =>
            setForm({
              ...form,
              productName: e.target.value,
            })
          }
          required
        />

        <input
          type="number"
          placeholder="Quantity"
          value={form.quantity}
          onChange={(e) =>
            setForm({
              ...form,
              quantity: e.target.value,
            })
          }
          required
        />

        <button type="submit">
          {editingId ? "Update Order" : "Add Order"}
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Product</th>
            <th>Quantity</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {orders.length > 0 ? (
            orders.map((order) => (
              <tr key={order._id}>
                <td>{order.customerName}</td>
                <td>{order.productName}</td>
                <td>{order.quantity}</td>

                <td>
                  <button onClick={() => handleEdit(order)}>
                    Edit
                  </button>
                </td>

                <td>
                  <button
                    onClick={() =>
                      handleDelete(order._id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No orders found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Orders;