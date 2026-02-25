import { Link } from "react-router-dom";


function Navbar() {
  return (
    <nav className="nav">
      <h2>Feedback System</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/student">Student</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;