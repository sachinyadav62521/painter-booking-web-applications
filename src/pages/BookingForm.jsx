import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { painters } from "../mockData";

const getCurrentUser = () =>
  JSON.parse(localStorage.getItem("currentUser") || "null");

function BookingForm() {
  const { painterId } = useParams();
  const navigate = useNavigate();
  const painter = painters.find((p) => p.id === painterId);

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [address, setAddress] = useState("");
  const [workType, setWorkType] = useState("");
  const [budget, setBudget] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const user = getCurrentUser();
    if (!user || user.role !== "customer") {
      navigate("/login");
    }
  }, [navigate]);

  if (!painter) return <p>Painter not found.</p>;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const user = getCurrentUser();
    if (!user) {
      setError("You must be logged in.");
      return;
    }

    const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");

    const newBooking = {
      id: Date.now().toString(),
      painterId: painter.id,
      painterName: painter.name,
      customerName: user.name,
      customerEmail: user.email,
      date,
      time,
      address,
      workType,
      budget,
      status: "pending",
    };

    bookings.push(newBooking);
    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("Booking request sent!");
    navigate("/customer/bookings");
  };

  return (
    <div className="form-container">
      <div className="card">
        <h1 className="page-title">Book {painter.name}</h1>
        <p className="page-subtitle">
          Share your project details so the painter can review and respond.
        </p>

        {error && <p style={{ color: "red", marginBottom: 8 }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />

          <label>Time</label>
          <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />

          <label>Address</label>
          <textarea
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />

          <label>Type of work</label>
          <input
            placeholder="e.g. 2BHK full interior"
            value={workType}
            onChange={(e) => setWorkType(e.target.value)}
            required
          />

          <label>Approximate budget (optional)</label>
          <input
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          />

          <button className="btn" type="submit">
            Send booking request
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookingForm;
