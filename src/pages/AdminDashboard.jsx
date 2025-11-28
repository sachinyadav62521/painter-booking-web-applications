import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const getCurrentUser = () =>
  JSON.parse(localStorage.getItem("currentUser") || "null");

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = getCurrentUser();
    if (!user || user.role !== "admin") {
      navigate("/login");
      return;
    }

    const allUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const allBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    setUsers(allUsers);
    setBookings(allBookings);
  }, [navigate]);

  return (
    <div>
      <h1 className="page-title">Admin dashboard</h1>
      <p className="page-subtitle">Quick overview of users and bookings.</p>

      <div className="card">
        <h3>Users</h3>
        <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 10 }}>
          Total: {users.length}
        </p>
        <ul style={{ fontSize: 14, paddingLeft: 18 }}>
          {users.map((u, index) => (
            <li key={index}>
              {u.name} – {u.email} ({u.role})
            </li>
          ))}
        </ul>
        {users.length === 0 && (
          <p style={{ fontSize: 14, color: "#6b7280" }}>No users yet.</p>
        )}
      </div>

      <div className="card">
        <h3>Bookings</h3>
        <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 10 }}>
          Total: {bookings.length}
        </p>
        {bookings.map((b) => (
          <p key={b.id} style={{ fontSize: 14 }}>
            {b.customerName} → {b.painterName} on {b.date} ({b.status})
          </p>
        ))}
        {bookings.length === 0 && (
          <p style={{ fontSize: 14, color: "#6b7280" }}>No bookings yet.</p>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
