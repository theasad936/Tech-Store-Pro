import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaShoppingCart, FaStar, FaEye } from "react-icons/fa";
import "../styles/ProductCard.css";

function ProductCard({ product, onAddToCart }) {
  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart(product);
  };

  return (
    <motion.div
      className="product-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
    >
      <Link to={`/product/${product.id}`} className="product-card-media">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        {product.originalPrice && (
          <span className="product-discount">
            -
            {Math.round(
              ((product.originalPrice - product.price) / product.originalPrice) *
                100
            )}
            %
          </span>
        )}
        <span className="product-quick-view">
          <FaEye /> View
        </span>
      </Link>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>

        <div className="product-rating">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={i < product.rating ? "star active" : "star"}
            />
          ))}
          <span className="rating-count">({product.reviews})</span>
        </div>

        <div className="product-price-row">
          <span className="current-price">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="original-price">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        <button type="button" className="btn-cart" onClick={handleAdd}>
          <FaShoppingCart />
          <span>Add to Cart</span>
        </button>
      </div>
    </motion.div>
  );
}

export default ProductCard;
