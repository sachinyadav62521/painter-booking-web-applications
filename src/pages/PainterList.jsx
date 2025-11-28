import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { painters } from "../mockData";

const getCurrentUser = () =>
  JSON.parse(localStorage.getItem("currentUser") || "null");

function PainterList() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = getCurrentUser();
    if (!user || user.role !== "customer") {
      navigate("/login");
    }
  }, [navigate]);

  const filtered = painters.filter((p) => {
    const term = search.toLowerCase();
    return (
      p.name.toLowerCase().includes(term) || p.city.toLowerCase().includes(term)
    );
  });

  return (
    <div>
      <h1 className="page-title">Available painters</h1>
      <p className="page-subtitle">Choose a painter that fits your style and budget.</p>

      <div className="card" style={{ marginBottom: 20 }}>
        <input
          placeholder="Search by name or city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.map((p) => (
        <div className="card" key={p.id}>
          <h3>
            {p.name}
            <span className="badge">⭐ {p.rating}</span>
          </h3>
          <p style={{ fontSize: 14, color: "#4b5563" }}>
            {p.city} • 🎯 {p.experienceYears} years experience
          </p>
          <p style={{ marginTop: 6 }}>
            Starting from <b>₹{p.startingPrice}</b>
          </p>
          <p style={{ marginTop: 6, fontSize: 13, color: "#6b7280" }}>
            Specialties: {p.specialties.join(", ")}
          </p>
          <button
            className="btn"
            style={{ marginTop: 10, marginRight: 8 }}
            onClick={() => navigate(`/painter/${p.id}`)}
          >
            View Profile
          </button>
          <button
            className="btn secondary"
            style={{ marginTop: 10 }}
            onClick={() => navigate(`/book/${p.id}`)}
          >
            Book Now
          </button>
        </div>
      ))}

      {filtered.length === 0 && (
        <p style={{ fontSize: 14, color: "#6b7280" }}>No painters found.</p>
      )}
    </div>
  );
}

export default PainterList;
