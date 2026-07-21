import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaTrash,
  FaPlus,
  FaMinus,
  FaShoppingCart,
  FaArrowLeft,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";
import "../styles/Cart.css";

function Cart() {
  const { cartItems, subtotal, cartCount, updateQuantity, removeFromCart, clearCart } = useCart();

  const tax = subtotal * 0.1;
  const shipping = subtotal > 500 ? 0 : subtotal === 0 ? 0 : 29.99;
  const total = subtotal + tax + shipping;

  const handleRemove = (id, name) => {
    removeFromCart(id);
    toast.success(`${name} removed from cart`);
  };

  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      clearCart();
      toast.success("Cart cleared");
    }
  };

  return (
    <div className="cart-page">
      <motion.div
        className="cart-header-section"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>
          <FaShoppingCart /> Shopping Cart
          {cartCount > 0 && (
            <span className="cart-count-badge">{cartCount} items</span>
          )}
        </h1>
      </motion.div>

      <div className="cart-container">
        {/* Cart Items */}
        <motion.div
          className="cart-items"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {cartItems.length > 0 ? (
            <>
              <div className="cart-header-row">
                <span className="col-product">Product</span>
                <span className="col-price">Price</span>
                <span className="col-quantity">Quantity</span>
                <span className="col-total">Total</span>
                <span className="col-action">Action</span>
              </div>

              <AnimatePresence>
                {cartItems.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    className="cart-item"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -60 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <div className="col-product item-product-info">
                      <Link to={`/product/${item.id}`}>
                        <img src={item.image} alt={item.name} />
                      </Link>
                      <div className="item-details">
                        <Link to={`/product/${item.id}`} className="item-name">
                          {item.name}
                        </Link>
                      </div>
                    </div>
                    <div className="col-price">
                      <span className="item-price">${item.price.toFixed(2)}</span>
                    </div>
                    <div className="col-quantity">
                      <div className="quantity-controls-cart">
                        <button
                          onClick={() => {
                            if (item.quantity <= 1) {
                              handleRemove(item.id, item.name);
                            } else {
                              updateQuantity(item.id, item.quantity - 1);
                            }
                          }}
                        >
                          <FaMinus />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <FaPlus />
                        </button>
                      </div>
                    </div>
                    <div className="col-total">
                      <span className="item-total-price">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                    <div className="col-action">
                      <button
                        className="btn-remove"
                        onClick={() => handleRemove(item.id, item.name)}
                        title="Remove"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              <div className="cart-actions-bar">
                <Link to="/products" className="continue-link">
                  <FaArrowLeft /> Continue Shopping
                </Link>
                <button className="clear-cart-btn" onClick={handleClearCart}>
                  Clear Cart
                </button>
              </div>
            </>
          ) : (
            <motion.div
              className="empty-cart"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="empty-cart-icon"><FaShoppingCart /></div>
              <h2>Your cart is empty</h2>
              <p>Looks like you haven't added anything to your cart yet.</p>
              <Link to="/products" className="btn btn-primary">
                Start Shopping
              </Link>
            </motion.div>
          )}
        </motion.div>

        {/* Cart Summary */}
        {cartItems.length > 0 && (
          <motion.div
            className="cart-summary"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal ({cartCount} items):</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax (10%):</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-row shipping">
              <span>Shipping:</span>
              <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>

            {shipping > 0 && (
              <p className="free-shipping-hint">
                Add ${(500 - subtotal).toFixed(2)} more for free shipping!
              </p>
            )}

            <motion.button
              type="button"
              className="checkout-btn"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                toast.success("Order placed successfully! Thank you for shopping.");
                clearCart();
              }}
            >
              Proceed to Checkout
            </motion.button>

            <div className="payment-icons">
              <span>We accept Visa, Mastercard, and cash on delivery</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Scoped styles */}
      <style>{`
        .cart-header-section {
          text-align: center;
          padding: 40px 20px;
          background: linear-gradient(135deg, #0d9488 0%, #0f766e 100%);
          color: white;
        }
        .cart-header-section h1 {
          font-size: 2.5rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin: 0;
        }
        .cart-count-badge {
          font-size: 1rem;
          background: rgba(255,255,255,0.2);
          padding: 4px 14px;
          border-radius: 20px;
          font-weight: 500;
        }
        .cart-header-row {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr 0.4fr;
          gap: 20px;
          padding-bottom: 16px;
          border-bottom: 2px solid #eee;
          font-weight: 600;
          color: #666;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .cart-item {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr 0.4fr;
          gap: 20px;
          align-items: center;
          padding: 20px 0;
          border-bottom: 1px solid #f0f0f0;
        }
        .item-product-info {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .item-product-info img {
          width: 70px;
          height: 70px;
          object-fit: cover;
          border-radius: 10px;
        }
        .item-name {
          font-weight: 600;
          color: #333;
          text-decoration: none;
        }
        .item-name:hover {
          color: #0d9488;
        }
        .item-price, .item-total-price {
          font-weight: 700;
          color: #0d9488;
          font-size: 1.1rem;
        }
        .quantity-controls-cart {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #f5f5f5;
          border-radius: 8px;
          padding: 6px 12px;
          width: fit-content;
        }
        .quantity-controls-cart button {
          background: white;
          border: none;
          width: 30px;
          height: 30px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          color: #0d9488;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .quantity-controls-cart button:hover {
          background: #0d9488;
          color: white;
        }
        .quantity-controls-cart span {
          min-width: 28px;
          text-align: center;
          font-weight: 700;
          font-size: 1rem;
        }
        .cart-actions-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 20px;
          margin-top: 10px;
        }
        .continue-link {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #0d9488;
          text-decoration: none;
          font-weight: 600;
        }
        .continue-link:hover {
          color: #0f766e;
        }
        .clear-cart-btn {
          background: none;
          border: 1px solid #ddd;
          padding: 8px 16px;
          border-radius: 8px;
          color: #999;
          cursor: pointer;
          font-size: 0.85rem;
          transition: all 0.2s;
        }
        .clear-cart-btn:hover {
          border-color: #ef4444;
          color: #ef4444;
        }
        .empty-cart {
          text-align: center;
          padding: 80px 20px;
        }
        .empty-cart-icon {
          font-size: 5rem;
          margin-bottom: 20px;
        }
        .empty-cart h2 {
          color: #333;
          margin-bottom: 10px;
        }
        .empty-cart p {
          color: #999;
          margin-bottom: 24px;
        }
        .free-shipping-hint {
          color: #4caf50;
          font-size: 0.85rem;
          font-weight: 600;
          margin: 10px 0 0;
          text-align: center;
        }
        .payment-icons {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 20px;
          color: #aaa;
          font-size: 0.85rem;
        }
        .icons-row {
          display: flex;
          gap: 6px;
          font-size: 1.2rem;
        }
        @media (max-width: 900px) {
          .cart-header-row, .cart-item {
            grid-template-columns: 1.5fr 1fr 1fr 0.4fr;
            gap: 10px;
          }
          .col-price { display: none; }
          .item-price { display: none; }
        }
        @media (max-width: 600px) {
          .cart-header-row, .cart-item {
            grid-template-columns: 1.3fr 1fr 0.3fr;
            gap: 8px;
          }
          .col-total { display: none; }
          .item-total-price { display: none; }
          .cart-header-section h1 {
            font-size: 1.6rem;
          }
        }
      `}</style>
    </div>
  );
}

export default Cart;
