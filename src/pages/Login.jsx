import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaGoogle, FaFacebook, FaKey, FaUser } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import "../styles/Login.css";

const Login = () => {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      if (user.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate(from, { replace: true });
      }
    }
  }, [user, navigate, from]);

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    // Clear individual error
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);

    // Simulate network delay
    setTimeout(() => {
      const result = login(formData.email, formData.password);
      setIsSubmitting(false);

      if (result.success) {
        toast.success(`Welcome back, ${result.user.name}!`);
        if (result.user.role === "admin") {
          navigate("/admin", { replace: true });
        } else {
          navigate(from, { replace: true });
        }
      } else {
        toast.error(result.error);
        setErrors({ general: result.error });
      }
    }, 800);
  };

  const fillDemoAdmin = () => {
    setFormData({ email: "admin@techstore.com", password: "admin123", remember: false });
    setErrors({});
  };

  const fillDemoUser = () => {
    setFormData({ email: "john@example.com", password: "password123", remember: false });
    setErrors({});
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left side - decorative */}
        <motion.div
          className="auth-decoration"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="auth-decoration-content">
            <Link to="/" className="auth-logo">
              <img src="/Teach Logo.png" alt="TechStore Pro" />
              <span>TechStore Pro</span>
            </Link>
            <h2>Welcome Back!</h2>
            <p>Sign in to access your account, track orders, and enjoy exclusive deals.</p>
            <div className="auth-features">
              <div className="auth-feature-item">
                <span className="auth-feature-icon">🚀</span>
                <span>Fast & Secure Checkout</span>
              </div>
              <div className="auth-feature-item">
                <span className="auth-feature-icon">📦</span>
                <span>Track Your Orders</span>
              </div>
              <div className="auth-feature-item">
                <span className="auth-feature-icon">💎</span>
                <span>Exclusive Member Deals</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right side - form */}
        <motion.div
          className="auth-form-section"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="auth-form-wrapper">
            <h1>Sign In</h1>
            <p className="auth-subtitle">
              Don't have an account?{" "}
              <Link to="/signup" className="auth-link">
                Create one
              </Link>
            </p>

            {errors.general && (
              <motion.div
                className="auth-error-banner"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {errors.general}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className={`form-group ${errors.email ? "has-error" : ""}`}>
                <label htmlFor="email">Email Address</label>
                <div className="input-with-icon">
                  <FaEnvelope className="input-icon" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                </div>
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>

              <div className={`form-group ${errors.password ? "has-error" : ""}`}>
                <label htmlFor="password">Password</label>
                <div className="input-with-icon">
                  <FaLock className="input-icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.password && <span className="field-error">{errors.password}</span>}
              </div>

              <div className="form-row">
                <label className="remember-me">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleChange}
                  />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  className="auth-link forgot-link"
                  onClick={() =>
                    toast("Password reset is coming soon. Use a demo account for now.", {
                      icon: "ℹ️",
                    })
                  }
                >
                  Forgot password?
                </button>
              </div>

              <motion.button
                type="submit"
                className="auth-btn"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </motion.button>
            </form>

            <div className="auth-divider">
              <span>Or continue with</span>
            </div>

            <div className="auth-social">
              <button
                type="button"
                className="social-btn"
                onClick={() => toast("Social login coming soon")}
              >
                <FaGoogle /> Google
              </button>
              <button
                type="button"
                className="social-btn"
                onClick={() => toast("Social login coming soon")}
              >
                <FaFacebook /> Facebook
              </button>
            </div>

            <div className="demo-accounts">
              <p className="demo-title">Demo Accounts</p>
              <button type="button" className="demo-btn admin" onClick={fillDemoAdmin}>
                <FaKey /> Fill Admin Credentials
              </button>
              <button type="button" className="demo-btn user" onClick={fillDemoUser}>
                <FaUser /> Fill User Credentials
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
