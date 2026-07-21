import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaTachometerAlt,
  FaBox,
  FaUsers,
  FaShoppingCart,
  FaChartLine,
  FaDollarSign,
  FaStar,
  FaTrash,
  FaEdit,
  FaSearch,
  FaSignOutAlt,
  FaHome,
  FaBars,
  FaTimes,
  FaPlus,
  FaClipboardList,
  FaChartBar,
  FaChartPie,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import products from "../../data/products";
import toast from "react-hot-toast";
import "../../styles/Admin.css";

// Tab components
const TabButton = ({ icon, label, active, onClick, badge }) => (
  <button
    className={`admin-tab-btn ${active ? "active" : ""}`}
    onClick={onClick}
  >
    {icon}
    <span>{label}</span>
    {badge != null && <span className="tab-badge">{badge}</span>}
  </button>
);

const StatCard = ({ icon, label, value, trend, color }) => (
  <motion.div
    className="stat-card"
    style={{ borderLeftColor: color }}
    whileHover={{ y: -5 }}
  >
    <div className="stat-icon" style={{ backgroundColor: color + "20", color }}>
      {icon}
    </div>
    <div className="stat-info">
      <p className="stat-label">{label}</p>
      <h3 className="stat-value">{value}</h3>
      {trend && (
        <span className={`stat-trend ${trend > 0 ? "positive" : "negative"}`}>
          {trend > 0 ? "↑" : "↓"} {Math.abs(trend)}% vs last month
        </span>
      )}
    </div>
  </motion.div>
);

const AdminDashboard = () => {
  const { user, logout, getAllUsers, deleteUser } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [allUsers, setAllUsers] = useState(() => getAllUsers());
  const [managedProducts, setManagedProducts] = useState(products);

  // Dummy order data
  const [orders] = useState([
    { id: "ORD-001", customer: "John Doe", items: 2, total: 899.99, status: "Delivered", date: "2024-07-15" },
    { id: "ORD-002", customer: "Jane Smith", items: 1, total: 349.99, status: "Processing", date: "2024-07-18" },
    { id: "ORD-003", customer: "Mike Johnson", items: 3, total: 2149.97, status: "Shipped", date: "2024-07-19" },
    { id: "ORD-004", customer: "Sarah Wilson", items: 1, total: 1299.99, status: "Pending", date: "2024-07-20" },
    { id: "ORD-005", customer: "Tom Brown", items: 2, total: 599.98, status: "Delivered", date: "2024-07-14" },
    { id: "ORD-006", customer: "Emily Davis", items: 1, total: 249.99, status: "Processing", date: "2024-07-20" },
    { id: "ORD-007", customer: "Chris Lee", items: 4, total: 3299.96, status: "Shipped", date: "2024-07-17" },
    { id: "ORD-008", customer: "Anna Taylor", items: 2, total: 459.98, status: "Delivered", date: "2024-07-13" },
  ]);

  const refreshUsers = () => setAllUsers(getAllUsers());

  const handleDeleteUser = (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      deleteUser(userId);
      refreshUsers();
      toast.success("User deleted successfully");
    }
  };

  const handleDeleteProduct = (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setManagedProducts((prev) => prev.filter((p) => p.id !== productId));
      toast.success("Product removed");
    }
  };

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
  };

  // Compute stats
  const totalRevenue = orders
    .filter((o) => o.status === "Delivered")
    .reduce((sum, o) => sum + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status === "Pending" || o.status === "Processing");
  const totalCustomers = allUsers.filter((u) => u.role === "user").length;
  const totalProducts = managedProducts.length;
  const lowStock = managedProducts.filter((p) => p.stock < 10).length;
  const outOfStock = managedProducts.filter((p) => p.stock === 0).length;

  const filteredOrders = searchTerm
    ? orders.filter(
        (o) =>
          o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          o.customer.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : orders;

  const filteredUsers = searchTerm
    ? allUsers.filter(
        (u) =>
          u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          u.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : allUsers;

  const filteredProducts = searchTerm
    ? managedProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.category.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : managedProducts;

  const getStatusBadge = (status) => {
    const colors = {
      Delivered: "bg-success",
      Processing: "bg-warning text-dark",
      Shipped: "bg-info text-dark",
      Pending: "bg-secondary",
      Cancelled: "bg-danger",
    };
    return <span className={`badge ${colors[status] || "bg-secondary"}`}>{status}</span>;
  };

  const getStockBadge = (stock) => {
    if (stock === 0) return <span className="badge bg-danger">Out of Stock</span>;
    if (stock < 10) return <span className="badge bg-warning text-dark">Low ({stock})</span>;
    return <span className="badge bg-success">In Stock ({stock})</span>;
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <Link to="/" className="sidebar-logo">
            <img src="/Teach Logo.png" alt="Logo" />
            <span>TechStore Admin</span>
          </Link>
          <button className="sidebar-close d-lg-none" onClick={toggleSidebar}>
            <FaTimes />
          </button>
        </div>

        <div className="sidebar-user">
          <div className="user-avatar">
            {user?.name?.charAt(0).toUpperCase() || "A"}
          </div>
          <div className="user-info">
            <p className="user-name">{user?.name || "Admin"}</p>
            <span className="user-role">Administrator</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <TabButton
            icon={<FaTachometerAlt />}
            label="Overview"
            active={activeTab === "overview"}
            onClick={() => { setActiveTab("overview"); setSidebarOpen(false); }}
          />
          <TabButton
            icon={<FaBox />}
            label="Products"
            active={activeTab === "products"}
            onClick={() => { setActiveTab("products"); setSidebarOpen(false); }}
            badge={totalProducts}
          />
          <TabButton
            icon={<FaShoppingCart />}
            label="Orders"
            active={activeTab === "orders"}
            onClick={() => { setActiveTab("orders"); setSidebarOpen(false); }}
            badge={pendingOrders.length}
          />
          <TabButton
            icon={<FaUsers />}
            label="Customers"
            active={activeTab === "users"}
            onClick={() => { setActiveTab("users"); setSidebarOpen(false); }}
            badge={totalCustomers}
          />
          <TabButton
            icon={<FaChartBar />}
            label="Analytics"
            active={activeTab === "analytics"}
            onClick={() => { setActiveTab("analytics"); setSidebarOpen(false); }}
          />
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="sidebar-link">
            <FaHome /> <span>Back to Store</span>
          </Link>
          <button className="sidebar-link logout" onClick={handleLogout}>
            <FaSignOutAlt /> <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Backdrop for mobile */}
      {sidebarOpen && (
        <div className="sidebar-backdrop" onClick={toggleSidebar} />
      )}

      {/* Main content */}
      <main className="admin-main">
        {/* Top bar */}
        <header className="admin-topbar">
          <button className="menu-toggle d-lg-none" onClick={toggleSidebar}>
            <FaBars />
          </button>
          <div className="topbar-search">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search products, orders, users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="topbar-actions">
            <Link to="/" className="topbar-btn" title="View Store">
              <FaHome />
            </Link>
            <button className="topbar-btn" onClick={handleLogout} title="Logout">
              <FaSignOutAlt />
            </button>
          </div>
        </header>

        {/* Content area */}
        <div className="admin-content">
          <AnimatePresence mode="wait">
            {/* ===== OVERVIEW TAB ===== */}
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="content-header">
                  <h2>Dashboard Overview</h2>
                  <p>Welcome back, {user?.name}! Here's what's happening today.</p>
                </div>

                <div className="stats-grid">
                  <StatCard
                    icon={<FaDollarSign />}
                    label="Total Revenue"
                    value={`$${totalRevenue.toLocaleString()}`}
                    trend={12.5}
                    color="#4caf50"
                  />
                  <StatCard
                    icon={<FaShoppingCart />}
                    label="Total Orders"
                    value={orders.length}
                    trend={8.2}
                    color="#0d9488"
                  />
                  <StatCard
                    icon={<FaUsers />}
                    label="Customers"
                    value={totalCustomers}
                    trend={15.3}
                    color="#ff9800"
                  />
                  <StatCard
                    icon={<FaBox />}
                    label="Products"
                    value={totalProducts}
                    color="#2196f3"
                  />
                </div>

                <div className="overview-grid">
                  {/* Recent Orders */}
                  <div className="overview-card">
                    <div className="card-header">
                      <h3><FaClipboardList /> Recent Orders</h3>
                      <button className="text-btn" onClick={() => setActiveTab("orders")}>
                        View All →
                      </button>
                    </div>
                    <div className="table-responsive">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Total</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {orders.slice(0, 5).map((order) => (
                            <tr key={order.id}>
                              <td className="fw-bold">{order.id}</td>
                              <td>{order.customer}</td>
                              <td>${order.total.toFixed(2)}</td>
                              <td>{getStatusBadge(order.status)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Inventory Alerts */}
                  <div className="overview-card">
                    <div className="card-header">
                      <h3><FaBox /> Inventory Status</h3>
                    </div>
                    <div className="inventory-stats">
                      <div className="inventory-item">
                        <span className="inv-label">Total Products</span>
                        <span className="inv-value">{totalProducts}</span>
                      </div>
                      <div className="inventory-item">
                        <span className="inv-label">Low Stock</span>
                        <span className="inv-value warning">{lowStock}</span>
                      </div>
                      <div className="inventory-item">
                        <span className="inv-label">Out of Stock</span>
                        <span className="inv-value danger">{outOfStock}</span>
                      </div>
                      <div className="inventory-item">
                        <span className="inv-label">Categories</span>
                        <span className="inv-value">
                          {[...new Set(managedProducts.map((p) => p.category))].length}
                        </span>
                      </div>
                    </div>
                    <div className="p-3">
                      <button className="text-btn" onClick={() => setActiveTab("products")}>
                        Manage Products →
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ===== PRODUCTS TAB ===== */}
            {activeTab === "products" && (
              <motion.div
                key="products"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="content-header">
                  <h2>Product Management</h2>
                  <p>{totalProducts} products across {[...new Set(managedProducts.map((p) => p.category))].length} categories</p>
                  <button className="admin-btn-primary">
                    <FaPlus /> Add Product
                  </button>
                </div>

                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Rating</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product.id}>
                          <td>
                            <img
                              src={product.image}
                              alt={product.name}
                              className="product-thumb"
                            />
                          </td>
                          <td>
                            <div>
                              <p className="fw-bold mb-0">{product.name}</p>
                              {product.badge && (
                                <span className="badge bg-primary me-1">{product.badge}</span>
                              )}
                            </div>
                          </td>
                          <td>{product.category}</td>
                          <td>
                            <span className="fw-bold">${product.price}</span>
                            {product.originalPrice && (
                              <span className="text-decoration-line-through text-muted ms-2 small">
                                ${product.originalPrice}
                              </span>
                            )}
                          </td>
                          <td>{getStockBadge(product.stock)}</td>
                          <td>
                            <div className="d-flex align-items-center gap-1">
                              <FaStar className="text-warning" />
                              <span>{product.rating}</span>
                              <span className="text-muted small">({product.reviews})</span>
                            </div>
                          </td>
                          <td>
                            <div className="d-flex gap-2">
                              <Link
                                to={`/product/${product.id}`}
                                className="btn btn-sm btn-outline-primary"
                              >
                                <FaEdit />
                              </Link>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleDeleteProduct(product.id)}
                              >
                                <FaTrash />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {filteredProducts.length === 0 && (
                        <tr>
                          <td colSpan={7} className="text-center py-4 text-muted">
                            No products found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* ===== ORDERS TAB ===== */}
            {activeTab === "orders" && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="content-header">
                  <h2>Order Management</h2>
                  <p>{orders.length} total orders | {pendingOrders.length} pending</p>
                </div>

                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Items</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map((order) => (
                        <tr key={order.id}>
                          <td className="fw-bold">{order.id}</td>
                          <td>{order.customer}</td>
                          <td>{order.items}</td>
                          <td className="fw-bold">${order.total.toFixed(2)}</td>
                          <td>{getStatusBadge(order.status)}</td>
                          <td>{order.date}</td>
                          <td>
                            <div className="d-flex gap-2">
                              <button className="btn btn-sm btn-outline-primary">
                                <FaEdit />
                              </button>
                              <button className="btn btn-sm btn-outline-success">
                                Update
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {filteredOrders.length === 0 && (
                        <tr>
                          <td colSpan={7} className="text-center py-4 text-muted">
                            No orders found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* ===== USERS TAB ===== */}
            {activeTab === "users" && (
              <motion.div
                key="users"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="content-header">
                  <h2>Customer Management</h2>
                  <p>{totalCustomers} registered customers</p>
                </div>

                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Joined</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map((u) => (
                        <tr key={u.id}>
                          <td>#{u.id}</td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <div className="user-table-avatar">
                                {u.name?.charAt(0).toUpperCase()}
                              </div>
                              <span>{u.name}</span>
                            </div>
                          </td>
                          <td>{u.email}</td>
                          <td>
                            <span className={`badge ${u.role === "admin" ? "bg-danger" : "bg-primary"}`}>
                              {u.role}
                            </span>
                          </td>
                          <td>{u.joinedAt}</td>
                          <td>
                            {u.role !== "admin" && (
                              <div className="d-flex gap-2">
                                <button className="btn btn-sm btn-outline-primary">
                                  <FaEdit />
                                </button>
                                <button
                                  className="btn btn-sm btn-outline-danger"
                                  onClick={() => handleDeleteUser(u.id)}
                                >
                                  <FaTrash />
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                      {filteredUsers.length === 0 && (
                        <tr>
                          <td colSpan={6} className="text-center py-4 text-muted">
                            No users found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* ===== ANALYTICS TAB ===== */}
            {activeTab === "analytics" && (
              <motion.div
                key="analytics"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="content-header">
                  <h2>Analytics & Reports</h2>
                  <p>Business performance insights</p>
                </div>

                <div className="analytics-grid">
                  {/* Category Breakdown */}
                  <div className="analytics-card">
                    <h3><FaChartPie /> Sales by Category</h3>
                    <div className="category-breakdown">
                      {["Mobile", "Computers", "Audio", "Wearables", "Accessories"].map((cat) => {
                        const count = managedProducts.filter((p) => p.category === cat).length;
                        const pct = Math.round((count / totalProducts) * 100);
                        return (
                          <div key={cat} className="breakdown-item">
                            <div className="breakdown-header">
                              <span>{cat}</span>
                              <span>{pct}%</span>
                            </div>
                            <div className="breakdown-bar">
                              <div
                                className="breakdown-fill"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Revenue Summary */}
                  <div className="analytics-card">
                    <h3><FaChartLine /> Revenue Summary</h3>
                    <div className="revenue-stats">
                      <div className="revenue-item">
                        <span className="rev-label">Today</span>
                        <span className="rev-value">$1,249.00</span>
                      </div>
                      <div className="revenue-item">
                        <span className="rev-label">This Week</span>
                        <span className="rev-value">$8,942.50</span>
                      </div>
                      <div className="revenue-item">
                        <span className="rev-label">This Month</span>
                        <span className="rev-value">$32,186.90</span>
                      </div>
                      <div className="revenue-item highlight">
                        <span className="rev-label">All Time</span>
                        <span className="rev-value">${totalRevenue.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Top Products */}
                  <div className="analytics-card span-2">
                    <h3><FaStar /> Top Selling Products</h3>
                    <div className="table-responsive">
                      <table className="admin-table">
                        <thead>
                          <tr>
                            <th>#</th>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Rating</th>
                            <th>Reviews</th>
                          </tr>
                        </thead>
                        <tbody>
                          {managedProducts
                            .sort((a, b) => b.reviews - a.reviews)
                            .slice(0, 5)
                            .map((p, idx) => (
                              <tr key={p.id}>
                                <td>{idx + 1}</td>
                                <td>{p.name}</td>
                                <td>{p.category}</td>
                                <td>${p.price}</td>
                                <td>
                                  <div className="d-flex align-items-center gap-1">
                                    <FaStar className="text-warning" />
                                    {p.rating}
                                  </div>
                                </td>
                                <td>{p.reviews}</td>
                              </tr>
                            ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
