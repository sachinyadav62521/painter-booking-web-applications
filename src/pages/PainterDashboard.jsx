import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const getCurrentUser = () =>
  JSON.parse(localStorage.getItem("currentUser") || "null");

function PainterDashboard() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  const loadBookings = () => {
    const all = JSON.parse(localStorage.getItem("bookings") || "[]");
    setBookings(all);
  };

  useEffect(() => {
    const user = getCurrentUser();
    if (!user || user.role !== "painter") {
      navigate("/login");
      return;
    }
    loadBookings();
  }, [navigate]);

  const updateStatus = (id, status) => {
    const all = JSON.parse(localStorage.getItem("bookings") || "[]");
    const updated = all.map((b) => (b.id === id ? { ...b, status } : b));
    localStorage.setItem("bookings", JSON.stringify(updated));
    setBookings(updated);
  };

  return (
    <div>
      <h1 className="page-title">Painter dashboard</h1>
      <p className="page-subtitle">Manage booking requests and ongoing jobs.</p>

      {bookings.map((b) => (
        <div className="card" key={b.id}>
          <p>
            <b>Customer:</b> {b.customerName} ({b.customerEmail})
          </p>
          <p>
            <b>Date:</b> {b.date} at {b.time}
          </p>
          <p>
            <b>Address:</b> {b.address}
          </p>
          <p>
            <b>Work:</b> {b.workType}
          </p>
          <p>
            <b>Status:</b> {b.status}
          </p>

          {b.status === "pending" && (
            <div style={{ marginTop: 10 }}>
              <button
                className="btn"
                style={{ marginRight: 8 }}
                onClick={() => updateStatus(b.id, "accepted")}
              >
                Accept
              </button>
              <button
                className="btn secondary"
                onClick={() => updateStatus(b.id, "rejected")}
              >
                Reject
              </button>
            </div>
          )}
        </div>
      ))}

      {bookings.length === 0 && (
        <p style={{ fontSize: 14, color: "#6b7280" }}>No booking requests yet.</p>
      )}
    </div>
  );
}

export default PainterDashboard;
