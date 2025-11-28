import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { painters } from "../mockData";

const getCurrentUser = () =>
  JSON.parse(localStorage.getItem("currentUser") || "null");

function PainterProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const painter = painters.find((p) => p.id === id);

  useEffect(() => {
    const user = getCurrentUser();
    if (!user || user.role !== "customer") {
      navigate("/login");
    }
  }, [navigate]);

  if (!painter) return <p>Painter not found.</p>;

  return (
    <div>
      <h1 className="page-title">{painter.name}</h1>
      <p className="page-subtitle">{painter.bio}</p>

      <div className="card">
        <p>
          <b>City:</b> {painter.city}
        </p>
        <p>
          <b>Experience:</b> {painter.experienceYears} years
        </p>
        <p>
          <b>Starting price:</b> ₹{painter.startingPrice}
        </p>
        <p>
          <b>Specialties:</b> {painter.specialties.join(", ")}
        </p>

        <button
          className="btn"
          style={{ marginTop: 12 }}
          onClick={() => navigate(`/book/${painter.id}`)}
        >
          Book this painter
        </button>
      </div>

      <div className="card">
        <h3>Portfolio</h3>
        {painter.portfolioImages.length === 0 && (
          <p style={{ fontSize: 14, color: "#6b7280" }}>
            This painter has not uploaded any work yet.
          </p>
        )}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 10 }}>
          {painter.portfolioImages.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="work"
              style={{
                width: 160,
                height: 120,
                objectFit: "cover",
                borderRadius: 10,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default PainterProfile;
