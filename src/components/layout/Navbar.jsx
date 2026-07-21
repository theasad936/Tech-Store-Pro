import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import NavLinks from "./NavLinks";
import SearchBar from "./SearchBar";
import MobileMenu from "./MobileMenu";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { FaShoppingCart, FaSignOutAlt, FaCog } from "react-icons/fa";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    toast.success("Logged out successfully");
    navigate("/");
  };

  const getInitials = (name) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="site-header">
      <nav className="site-nav">
        <MobileMenu />

        <Link to="/" className="nav-brand">
          <img src="/Teach Logo.png" alt="TechStore Pro" />
          <span className="nav-brand-text d-none d-sm-inline">
            TechStore <span>Pro</span>
          </span>
        </Link>

        <NavLinks />

        <div className="nav-actions">
          <SearchBar />

          <Link to="/cart" className="nav-icon-btn" title="Cart" aria-label="Shopping cart">
            <FaShoppingCart style={{ fontSize: "1.2rem" }} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          {user ? (
            <div className="position-relative" ref={dropdownRef}>
              <button
                className="nav-user-btn"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                title={user.name}
                type="button"
              >
                <div className="nav-user-avatar">{getInitials(user.name)}</div>
                <span className="d-none d-md-inline nav-user-name">
                  {user.name.split(" ")[0]}
                </span>
              </button>

              {dropdownOpen && (
                <div className="user-dropdown">
                  <div className="dropdown-header">
                    <div className="dropdown-avatar">{getInitials(user.name)}</div>
                    <div>
                      <p className="dropdown-name">{user.name}</p>
                      <p className="dropdown-email">{user.email}</p>
                    </div>
                  </div>
                  <div className="dropdown-divider" />

                  {isAdmin && (
                    <Link
                      to="/admin"
                      className="dropdown-item"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <FaCog /> Admin Dashboard
                    </Link>
                  )}

                  <Link
                    to="/cart"
                    className="dropdown-item"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <FaShoppingCart /> My Cart ({cartCount})
                  </Link>

                  <button type="button" className="dropdown-item" onClick={handleLogout}>
                    <FaSignOutAlt /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="d-flex align-items-center gap-2">
              <Link to="/login" className="btn btn-outline-primary btn-sm px-3">
                Sign In
              </Link>
              <Link
                to="/signup"
                className="btn btn-primary btn-sm px-3 d-none d-md-inline-flex"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
