import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">InkSphere</Link>

      <div className="nav-links">
        <Link to="/">Blogs</Link>

        {user ? (
          <>
            <Link to="/create">Write</Link>
            <Link to="/my-posts">My Blogs</Link>
            <Link to="/profile">Profile</Link>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="create-btn">Join Now</Link>
          </>
        )}
      </div>
    </nav>
  );
}