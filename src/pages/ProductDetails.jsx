import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaStar, FaShoppingCart, FaArrowLeft, FaHeart, FaShare, FaCheck } from "react-icons/fa";
import { getProductById, getRelatedProducts } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductCard from "./ProductCard";
import toast from "react-hot-toast";
import "../styles/ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState("description");

  const product = getProductById(id);
  const relatedProducts = product ? getRelatedProducts(product, 4) : [];

  if (!product) {
    return (
      <div className="product-details">
        <div className="not-found">
          <h2>Product Not Found</h2>
          <p>The product you're looking for doesn't exist.</p>
          <Link to="/products" className="btn btn-primary">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${product.name} added to cart`);
  };

  const handleAddRelated = (p) => {
    addToCart(p);
    toast.success(`${p.name} added to cart`);
  };

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;

  return (
    <div className="product-details">
      {/* Back button */}
      <motion.button
        className="back-btn"
        onClick={() => navigate(-1)}
        whileHover={{ x: -5 }}
      >
        <FaArrowLeft /> Back
      </motion.button>

      <motion.div
        className="details-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Product Images */}
        <motion.div
          className="details-image"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="main-image">
            <img
              src={product.gallery?.[selectedImage] || product.image}
              alt={product.name}
            />
            {product.badge && (
              <span className="product-badge">{product.badge}</span>
            )}
          </div>
          {product.gallery && product.gallery.length > 1 && (
            <div className="image-thumbnails">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  className={`thumbnail ${selectedImage === idx ? "active" : ""}`}
                  onClick={() => setSelectedImage(idx)}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Product Info */}
        <motion.div
          className="details-info"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="product-category">{product.subcategory || product.category}</p>
          <h1>{product.name}</h1>

          {/* Rating */}
          <div className="rating-section">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={i < product.rating ? "star active" : "star"}
                />
              ))}
            </div>
            <span className="reviews">
              {product.rating} · ({product.reviews} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="price-section">
            <span className="current-price">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <>
                <span className="original-price">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="discount">-{discount}%</span>
              </>
            )}
          </div>

          {/* Stock status */}
          <div className="stock-status">
            {product.stock > 0 ? (
              <span className="in-stock">
                <FaCheck /> In Stock ({product.stock} available)
              </span>
            ) : (
              <span className="out-of-stock">Out of Stock</span>
            )}
          </div>

          {/* Tabs: Description / Features / Specs */}
          <div className="info-tabs">
            <button
              className={`info-tab ${activeTab === "description" ? "active" : ""}`}
              onClick={() => setActiveTab("description")}
            >
              Description
            </button>
            <button
              className={`info-tab ${activeTab === "features" ? "active" : ""}`}
              onClick={() => setActiveTab("features")}
            >
              Features
            </button>
            <button
              className={`info-tab ${activeTab === "specs" ? "active" : ""}`}
              onClick={() => setActiveTab("specs")}
            >
              Specs
            </button>
          </div>

          <div className="tab-content">
            {activeTab === "description" && (
              <p className="description">{product.fullDescription}</p>
            )}

            {activeTab === "features" && (
              <ul className="features-list">
                {product.features.map((feature, idx) => (
                  <li key={idx}>
                    <FaCheck className="feature-check" /> {feature}
                  </li>
                ))}
              </ul>
            )}

            {activeTab === "specs" && (
              <div className="specs-grid">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="spec-item">
                    <span className="spec-label">{key}</span>
                    <span className="spec-value">{value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quantity and Add to Cart */}
          <div className="purchase-section">
            <div className="quantity-selector">
              <label>Qty:</label>
              <div className="quantity-controls">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  −
                </button>
                <span className="quantity-value">{quantity}</span>
                <button
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
            </div>

            <motion.button
              className="btn-add-cart"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              <FaShoppingCart /> Add to Cart
            </motion.button>

            <div className="action-btns">
              <button className="action-btn" title="Add to Wishlist">
                <FaHeart />
              </button>
              <button className="action-btn" title="Share">
                <FaShare />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <motion.section
          className="related-products"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Related Products</h2>
          <div className="related-grid">
            {relatedProducts.map((rp) => (
              <ProductCard key={rp.id} product={rp} onAddToCart={handleAddRelated} />
            ))}
          </div>
        </motion.section>
      )}

      {/* Scoped styles for new elements */}
      <style>{`
        .not-found {
          text-align: center;
          padding: 80px 20px;
        }
        .not-found h2 {
          font-size: 2rem;
          color: #333;
          margin-bottom: 12px;
        }
        .main-image {
          position: relative;
          border-radius: 15px;
          overflow: hidden;
          background: #f8f8f8;
        }
        .main-image img {
          width: 100%;
          max-height: 450px;
          object-fit: contain;
        }
        .product-badge {
          position: absolute;
          top: 16px;
          left: 16px;
          background: linear-gradient(135deg, #0d9488, #0f766e);
          color: white;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 0.82rem;
          font-weight: 700;
        }
        .image-thumbnails {
          display: flex;
          gap: 10px;
          margin-top: 14px;
        }
        .thumbnail {
          width: 64px;
          height: 64px;
          border: 2px solid #ddd;
          border-radius: 10px;
          overflow: hidden;
          cursor: pointer;
          background: #f8f8f8;
          padding: 0;
          transition: all 0.2s;
        }
        .thumbnail.active {
          border-color: #0d9488;
          box-shadow: 0 0 0 2px rgba(102,126,234,0.3);
        }
        .thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .stock-status {
          margin-bottom: 16px;
        }
        .in-stock {
          color: #4caf50;
          font-weight: 600;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .out-of-stock {
          color: #ef4444;
          font-weight: 600;
          font-size: 0.9rem;
        }
        .info-tabs {
          display: flex;
          gap: 0;
          border-bottom: 2px solid #e5e7eb;
          margin-bottom: 20px;
        }
        .info-tab {
          padding: 10px 20px;
          border: none;
          background: none;
          font-weight: 600;
          color: #999;
          cursor: pointer;
          font-size: 0.9rem;
          border-bottom: 2px solid transparent;
          margin-bottom: -2px;
          transition: all 0.2s;
        }
        .info-tab.active {
          color: #0d9488;
          border-bottom-color: #0d9488;
        }
        .tab-content {
          min-height: 120px;
        }
        .feature-check {
          color: #4caf50;
          flex-shrink: 0;
        }
        .quantity-value {
          min-width: 36px;
          text-align: center;
          font-weight: 600;
          font-size: 1rem;
        }
        .action-btns {
          display: flex;
          gap: 8px;
        }
        .action-btn {
          width: 44px;
          height: 44px;
          border: 2px solid #e5e7eb;
          border-radius: 10px;
          background: white;
          color: #888;
          font-size: 1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .action-btn:hover {
          border-color: #0d9488;
          color: #0d9488;
        }
        .related-products {
          padding: 60px 40px;
          max-width: 1400px;
          margin: 0 auto;
        }
        .related-products h2 {
          font-size: 1.8rem;
          font-weight: 700;
          color: #333;
          margin-bottom: 30px;
          text-align: center;
        }
        .related-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 25px;
        }
        @media (max-width: 768px) {
          .related-products {
            padding: 40px 20px;
          }
          .related-grid {
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 15px;
          }
        }
      `}</style>
    </div>
  );
}

export default ProductDetails;
