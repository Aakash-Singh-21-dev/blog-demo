import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function UserIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </svg>
  );
}

function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    setOpen(false);
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/contact">Contact Us</Link>
        {user && <Link to="/favourites">Favourites</Link>}
      </div>

      <div className="nav-right">
        {user ? (
          <div className="dropdown-wrap">
            <button
              className="icon-btn"
              onClick={() => setOpen(!open)}
              title="Account"
            >
              <UserIcon />
              <span className="icon-label">{user.name.split(" ")[0]}</span>
            </button>
            {open && (
              <div className="dropdown">
                <p className="dropdown-name">Hi, {user.name}</p>
                <button className="dropdown-item" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login" className="icon-btn" title="Login">
            <UserIcon />
            <span className="icon-label">Login</span>
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
