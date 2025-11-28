import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const getCurrentUser = () =>
  JSON.parse(localStorage.getItem("currentUser") || "null");

function CustomerBookings() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = getCurrentUser();
    if (!user || user.role !== "customer") {
      navigate("/login");
      return;
    }

    const all = JSON.parse(localStorage.getItem("bookings") || "[]");
    const mine = all.filter((b) => b.customerEmail === user.email);
    setBookings(mine);
  }, [navigate]);

  return (
    <div>
      <h1 className="page-title">My bookings</h1>
      <p className="page-subtitle">Track the status of your painting projects.</p>

      {bookings.map((b) => (
        <div className="card" key={b.id}>
          <p>
            <b>Painter:</b> {b.painterName}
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
        </div>
      ))}

      {bookings.length === 0 && (
        <p style={{ fontSize: 14, color: "#6b7280" }}>No bookings yet.</p>
      )}
    </div>
  );
}

export default CustomerBookings;
