import { useNavigate } from "react-router-dom";

function DashboardHome() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Main Dashboard</h1>

      <button onClick={() => navigate("/student-login")}>
        Student Login
      </button>

      <button onClick={() => navigate("/admin-login")}>
        Admin Login
      </button>
    </div>
  );
}

export default DashboardHome;