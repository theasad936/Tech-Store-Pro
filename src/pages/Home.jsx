import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaShoppingCart,
  FaTruck,
  FaHeadset,
  FaShieldAlt,
  FaStar,
  FaArrowRight,
  FaHeadphones,
  FaMobileAlt,
  FaLaptop,
  FaClock,
  FaPlug,
  FaGamepad,
  FaTabletAlt,
  FaHome,
} from "react-icons/fa";
import products, {
  getFeaturedProducts,
  categoryMeta,
  getCategoryCount,
} from "../data/products";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";
import "../styles/Home.css";

const iconMap = {
  Mobile: FaMobileAlt,
  Computers: FaLaptop,
  Audio: FaHeadphones,
  Wearables: FaClock,
  Accessories: FaPlug,
  Gaming: FaGamepad,
  Tablets: FaTabletAlt,
  "Smart Home": FaHome,
};

function Home() {
  const { addToCart } = useCart();
  const featuredProducts = getFeaturedProducts();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="home">
      <motion.section
        className="hero-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        <div className="hero-content">
          <motion.p
            className="hero-brand"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.55 }}
          >
            TechStore <span>Pro</span>
          </motion.p>
          <motion.h1
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.55 }}
          >
            Premium tech, curated for professionals
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.55 }}
          >
            Smartphones, laptops, audio, gaming, and smart home — shipped fast
            with free delivery on orders over $500.
          </motion.p>
          <motion.div
            className="hero-buttons"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.55 }}
          >
            <Link to="/products" className="hero-btn-primary">
              Shop Now <FaArrowRight />
            </Link>
            <Link to="/categories" className="hero-btn-secondary">
              Explore Categories
            </Link>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="features-section"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2>Why Choose TechStore Pro?</h2>
        <div className="features-grid">
          <motion.div className="feature-card" variants={itemVariants}>
            <div className="feature-icon-wrap">
              <FaShoppingCart className="feature-icon" />
            </div>
            <h3>Easy Shopping</h3>
            <p>
              Intuitive browsing, detailed specs, and one-click checkout make
              buying tech effortless.
            </p>
          </motion.div>

          <motion.div className="feature-card" variants={itemVariants}>
            <div className="feature-icon-wrap">
              <FaTruck className="feature-icon" />
            </div>
            <h3>Free Shipping</h3>
            <p>
              Free express delivery on all orders over $500. Fast, reliable, and
              trackable.
            </p>
          </motion.div>

          <motion.div className="feature-card" variants={itemVariants}>
            <div className="feature-icon-wrap">
              <FaHeadset className="feature-icon" />
            </div>
            <h3>24/7 Support</h3>
            <p>
              Expert tech support available around the clock. Chat, call, or
              email — we&apos;re here.
            </p>
          </motion.div>

          <motion.div className="feature-card" variants={itemVariants}>
            <div className="feature-icon-wrap">
              <FaShieldAlt className="feature-icon" />
            </div>
            <h3>Secure Payment</h3>
            <p>
              Bank-grade encryption and multiple payment options for safe,
              worry-free transactions.
            </p>
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        className="featured-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        viewport={{ once: true }}
      >
        <div className="section-header">
          <h2>Featured Products</h2>
          <Link to="/products" className="view-all-link">
            View All <FaArrowRight />
          </Link>
        </div>
        <div className="featured-grid">
          {featuredProducts.slice(0, 8).map((product, idx) => (
            <motion.div
              key={product.id}
              className="featured-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
            >
              <Link to={`/product/${product.id}`} className="featured-card-link">
                <div className="featured-img-container">
                  <img src={product.image} alt={product.name} />
                  {product.badge && (
                    <span className="featured-badge">{product.badge}</span>
                  )}
                  {product.originalPrice && (
                    <span className="featured-discount">
                      -
                      {Math.round(
                        ((product.originalPrice - product.price) /
                          product.originalPrice) *
                          100
                      )}
                      %
                    </span>
                  )}
                </div>
                <div className="featured-info">
                  <p className="featured-category">{product.category}</p>
                  <h3>{product.name}</h3>
                  <div className="featured-rating">
                    <FaStar className="star-active" />
                    <span>
                      {product.rating} ({product.reviews})
                    </span>
                  </div>
                  <div className="featured-price">
                    <span className="fp-current">${product.price}</span>
                    {product.originalPrice && (
                      <span className="fp-original">${product.originalPrice}</span>
                    )}
                  </div>
                </div>
              </Link>
              <button
                type="button"
                className="featured-add-btn"
                onClick={(e) => handleAddToCart(product, e)}
              >
                <FaShoppingCart /> Add to Cart
              </button>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="categories-showcase"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.55 }}
        viewport={{ once: true }}
      >
        <h2>Shop by Category</h2>
        <p className="showcase-sub">
          {products.length} products across {categoryMeta.length} categories
        </p>
        <div className="showcase-grid">
          {categoryMeta.map((cat) => {
            const Icon = iconMap[cat.name] || FaPlug;
            return (
              <motion.div
                key={cat.name}
                className="showcase-card"
                whileHover={{ y: -4 }}
                style={{ borderTopColor: cat.color }}
              >
                <Link
                  to={`/products?category=${encodeURIComponent(cat.name)}`}
                  className="showcase-link"
                >
                  <span
                    className="showcase-icon"
                    style={{ backgroundColor: cat.color }}
                  >
                    <Icon />
                  </span>
                  <h3>{cat.name}</h3>
                  <p>{getCategoryCount(cat.name)} products</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      <motion.section
        className="cta-section"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        viewport={{ once: true }}
      >
        <h2>Ready to Upgrade Your Tech?</h2>
        <p>
          Join thousands of satisfied customers. Free shipping on orders over
          $500.
        </p>
        <div className="cta-buttons">
          <Link to="/products" className="cta-btn-primary">
            Start Shopping
          </Link>
          <Link to="/signup" className="cta-btn-secondary">
            Create Account
          </Link>
        </div>
      </motion.section>
    </div>
  );
}

export default Home;
