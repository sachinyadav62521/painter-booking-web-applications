import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const getCurrentUser = () =>
  JSON.parse(localStorage.getItem("currentUser") || "null");

function CustomerHome() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = getCurrentUser();
    if (!user || user.role !== "customer") {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div>
      <h1 className="page-title">Book trusted painters in your city</h1>
      <p className="page-subtitle">
        Compare portfolios, ratings and prices before you book.
      </p>

      <div className="card">
        <h3>Ready to get started?</h3>
        <p style={{ margin: "8px 0 16px" }}>
          Browse verified painters and send a booking request in just a few clicks.
        </p>
        <button className="btn" onClick={() => navigate("/painters")}>
          Browse Painters
        </button>
      </div>
    </div>
  );
}

export default CustomerHome;
