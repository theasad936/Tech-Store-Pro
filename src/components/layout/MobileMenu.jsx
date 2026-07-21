import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import {
  FaShoppingCart,
  FaSignOutAlt,
  FaCog,
  FaBars,
  FaTimes,
  FaHome,
  FaStore,
  FaThLarge,
  FaInfoCircle,
  FaEnvelope,
} from "react-icons/fa";
import toast from "react-hot-toast";

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();

  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    toast.success("Logged out");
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

  const navItems = [
    { to: "/", label: "Home", icon: FaHome, end: true },
    { to: "/products", label: "Shop", icon: FaStore },
    { to: "/categories", label: "Categories", icon: FaThLarge },
    { to: "/cart", label: "Cart", icon: FaShoppingCart },
    { to: "/about", label: "About", icon: FaInfoCircle },
    { to: "/contact", label: "Contact", icon: FaEnvelope },
  ];

  return (
    <>
      <button
        type="button"
        className="mobile-menu-btn"
        onClick={() => setIsOpen(true)}
        title="Menu"
        aria-label="Open menu"
      >
        <FaBars size={20} />
      </button>

      {isOpen && <div className="mobile-backdrop" onClick={closeMenu} />}

      <div className={`mobile-panel ${isOpen ? "open" : ""}`}>
        <div className="mobile-panel-header">
          <Link
            to="/"
            className="d-flex align-items-center gap-2 text-decoration-none"
            onClick={closeMenu}
          >
            <img
              src="/Teach Logo.png"
              alt="Logo"
              style={{ width: 32, height: 32, borderRadius: 8, objectFit: "cover" }}
            />
            <span className="fw-bold text-white">TechStore Pro</span>
          </Link>
          <button type="button" className="mobile-close-btn" onClick={closeMenu} aria-label="Close menu">
            <FaTimes />
          </button>
        </div>

        <div className="mobile-user-section">
          {user ? (
            <div className="mobile-user-info">
              <div className="mobile-user-avatar">{getInitials(user.name)}</div>
              <div>
                <p className="mobile-user-name">{user.name}</p>
                <p className="mobile-user-email">{user.email}</p>
              </div>
            </div>
          ) : (
            <div className="mobile-auth-buttons">
              <Link to="/login" className="mobile-btn-primary" onClick={closeMenu}>
                Sign In
              </Link>
              <Link to="/signup" className="mobile-btn-secondary" onClick={closeMenu}>
                Create Account
              </Link>
            </div>
          )}
        </div>

        <nav className="mobile-nav">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `mobile-nav-link${isActive ? " active" : ""}`
              }
              onClick={closeMenu}
            >
              <Icon />
              {label}
              {to === "/cart" && cartCount > 0 && (
                <span className="mobile-cart-badge">{cartCount}</span>
              )}
            </NavLink>
          ))}
        </nav>

        {user && (
          <div className="mobile-actions">
            {isAdmin && (
              <Link to="/admin" className="mobile-action-link" onClick={closeMenu}>
                <FaCog /> Admin Dashboard
              </Link>
            )}
            <button type="button" className="mobile-action-link logout" onClick={handleLogout}>
              <FaSignOutAlt /> Sign Out
            </button>
          </div>
        )}

        <div className="mobile-footer-note">
          <p>© {new Date().getFullYear()} TechStore Pro</p>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
