import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

const getCurrentUser = () =>
  JSON.parse(localStorage.getItem("currentUser") || "null");

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      if (user.role === "customer") navigate("/customer/home");
      else if (user.role === "painter") navigate("/painter/dashboard");
      else navigate("/admin/dashboard");
    }
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const found = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) {
      setError("Invalid email or password.");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(found));

    if (found.role === "customer") navigate("/customer/home");
    else if (found.role === "painter") navigate("/painter/dashboard");
    else navigate("/admin/dashboard");
  };

  return (
    <div className="form-container">
      <div className="card">
        <h1 className="page-title">Welcome back</h1>
        <p className="page-subtitle">
          Login to book professional painters or manage your jobs.
        </p>

        {error && <p style={{ color: "red", marginBottom: 8 }}>{error}</p>}

        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            type="email"
          />

          <label>Password</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            type="password"
          />

          <button className="btn" type="submit">
            Login
          </button>
        </form>

        <p style={{ marginTop: 10, fontSize: 14 }}>
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
