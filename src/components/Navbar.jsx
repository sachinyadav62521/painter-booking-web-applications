import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser") || "null");

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <div className="navbar">
      <h2>🎨 PainterPro</h2>

      {!user && (
        <>
          <NavLink to="/login" className="nav-link">
            Login
          </NavLink>
        </>
      )}

      {user?.role === "customer" && (
        <>
          <NavLink to="/customer/home" className="nav-link">
            Customer Home
          </NavLink>
          <NavLink to="/painters" className="nav-link">
            Browse Painters
          </NavLink>
          <NavLink to="/customer/bookings" className="nav-link">
            My Bookings
          </NavLink>
        </>
      )}

      {user?.role === "painter" && (
        <NavLink to="/painter/dashboard" className="nav-link">
          Painter Dashboard
        </NavLink>
      )}

      {user?.role === "admin" && (
        <NavLink to="/admin/dashboard" className="nav-link">
          Admin Dashboard
        </NavLink>
      )}

      {user && (
        <button
          onClick={handleLogout}
          className="btn"
          style={{ marginTop: "auto", marginRight: 8 }}
        >
          Logout
        </button>
      )}
    </div>
  );
}

export default Navbar;
