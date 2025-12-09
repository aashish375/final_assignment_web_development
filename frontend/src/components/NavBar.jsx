import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import "./NavBar.css";

function NavBar() {
  const navigate = useNavigate();
  const { isLoggedIn, userName, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">MyRestaurant</h2>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/restaurants">Restaurants</Link></li>
        
        {!isLoggedIn ? (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        ) : (
          <>
            <li style={{ color: "white", fontWeight: "bold" }}>Welcome, {userName || "User"}</li>
            <li><button onClick={handleLogout} style={{ padding: "8px 16px", backgroundColor: "#ff6b6b", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Logout</button></li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default NavBar;
