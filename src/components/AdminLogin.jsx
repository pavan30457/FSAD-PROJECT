import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [facultyId, setFacultyId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Create default admin if not exists
  useEffect(() => {
    const admin = JSON.parse(localStorage.getItem("admin"));

    if (!admin) {
      const defaultAdmin = {
        facultyId: "FAC123",
        email: "admin@college.com",
        password: "admin123",
      };
      localStorage.setItem("admin", JSON.stringify(defaultAdmin));
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    const admin = JSON.parse(localStorage.getItem("admin"));

    if (
      facultyId === admin.facultyId &&
      email === admin.email &&
      password === admin.password
    ) {
      alert("Admin Login Successful!");
      navigate("/admin");
    } else {
      alert("Invalid Admin Credentials!");
    }
  };

  return (
    <div className="admin-login-container">
      <h2>Admin Login</h2>

      <form onSubmit={handleLogin} className="admin-login-form">
        <input
          type="text"
          placeholder="Faculty ID"
          value={facultyId}
          onChange={(e) => setFacultyId(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      <div className="default-admin-info">
        <strong>Default Admin Credentials:</strong>
        <br />
        Faculty ID: FAC123
        <br />
        Email: admin@college.com
        <br />
        Password: admin123
      </div>
    </div>
  );
}

export default AdminLogin;