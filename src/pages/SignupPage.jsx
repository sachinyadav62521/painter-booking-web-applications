import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function SignupPage() {
  const [role, setRole] = useState("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const exists = users.find((u) => u.email === email);
    if (exists) {
      setError("Email already registered. Please login.");
      return;
    }

    const newUser = { name, email, password, role };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="form-container">
      <div className="card">
        <h1 className="page-title">Create your account</h1>
        <p className="page-subtitle">Join as a customer or professional painter.</p>

        {error && <p style={{ color: "red", marginBottom: 8 }}>{error}</p>}

        <form onSubmit={handleSignup}>
          <label>Full Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required />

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

          <label>Account Type</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="customer">Customer</option>
            <option value="painter">Painter</option>
            <option value="admin">Admin</option>
          </select>

          <button className="btn" type="submit">
            Signup
          </button>
        </form>

        <p style={{ marginTop: 10, fontSize: 14 }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default SignupPage;
