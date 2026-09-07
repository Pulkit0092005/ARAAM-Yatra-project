import { Link, useNavigate } from "react-router-dom";
import { FaHome, FaMapMarkedAlt, FaCalendarCheck, FaTachometerAlt, FaPhoneAlt, FaSignInAlt, FaUserPlus, FaSignOutAlt } from "react-icons/fa";
import "./Navbar.css";

function Navbar({ token, setToken }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">🕌</span>
          Aaram Yatra
        </Link>

        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              <FaHome /> Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/destinations" className="nav-link">
              <FaMapMarkedAlt /> Destinations
            </Link>
          </li>
          {token && (
            <li className="nav-item">
              <Link to="/booking" className="nav-link">
                <FaCalendarCheck /> Book Tour
              </Link>
            </li>
          )}
          {token && (
            <li className="nav-item">
              <Link to="/dashboard" className="nav-link">
                <FaTachometerAlt /> Dashboard
              </Link>
            </li>
          )}
          <li className="nav-item">
            <Link to="/contact" className="nav-link">
              <FaPhoneAlt /> Contact
            </Link>
          </li>
          {!token ? (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-link btn-login">
                  <FaSignInAlt /> Login
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/register" className="nav-link btn-register">
                  <FaUserPlus /> Register
                </Link>
              </li>
            </>
          ) : (
            <li className="nav-item">
              <button onClick={handleLogout} className="nav-link btn-logout">
                <FaSignOutAlt /> Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;