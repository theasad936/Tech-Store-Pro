import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FaSearch } from "react-icons/fa";
import ProductCard from "./ProductCard";
import products, { categories, searchProducts } from "../data/products";
import { useCart } from "../context/CartContext";
import toast from "react-hot-toast";
import "../styles/Products.css";

function Products() {
  const { addToCart } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category") || "All";
  const queryFromUrl = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState(
    categories.includes(categoryFromUrl) ? categoryFromUrl : "All"
  );
  const [searchQuery, setSearchQuery] = useState(queryFromUrl);
  const [priceRange, setPriceRange] = useState(3000);
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    const cat = searchParams.get("category");
    const q = searchParams.get("q") || "";
    if (cat && categories.includes(cat)) {
      setSelectedCategory(cat);
    } else if (!cat) {
      setSelectedCategory("All");
    }
    setSearchQuery(q);
  }, [searchParams]);

  const allCategories = ["All", ...categories];

  const filteredProducts = useMemo(() => {
    let result = searchQuery
      ? searchProducts(searchQuery)
      : [...products];

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    result = result.filter((p) => p.price <= priceRange);

    switch (sortBy) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case "name":
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return result;
  }, [selectedCategory, priceRange, sortBy, searchQuery]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === "All") {
      next.delete("category");
    } else {
      next.set("category", cat);
    }
    setSearchParams(next);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="products-page">
      <motion.section
        className="products-header page-hero"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Our Products</h1>
        <p>
          {searchQuery
            ? `Results for “${searchQuery}”`
            : `Discover ${products.length}+ premium tech products curated for you`}
        </p>
      </motion.section>

      <div className="products-container">
        <motion.aside
          className="products-sidebar"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3>Categories</h3>
          <div className="category-list">
            {allCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`category-btn ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
                {cat !== "All" && (
                  <span className="category-count">
                    {products.filter((p) => p.category === cat).length}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="filter-section">
            <h3>Price Range</h3>
            <div className="price-range">
              <input
                type="range"
                min="0"
                max="3000"
                step="50"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="price-slider"
              />
              <div className="price-range-labels">
                <span>$0</span>
                <span className="price-text">Up to ${priceRange}</span>
              </div>
            </div>
          </div>

          <div className="filter-section">
            <h3>Sort By</h3>
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="name">Name: A-Z</option>
            </select>
          </div>

          <div className="filter-section">
            <p className="results-count">
              Showing <strong>{filteredProducts.length}</strong> of{" "}
              <strong>{products.length}</strong> products
            </p>
          </div>
        </motion.aside>

        <motion.div
          className="products-grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          key={selectedCategory + priceRange + sortBy + searchQuery}
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <motion.div key={product.id} variants={itemVariants}>
                <ProductCard product={product} onAddToCart={handleAddToCart} />
              </motion.div>
            ))
          ) : (
            <div className="no-products">
              <div className="no-products-icon">
                <FaSearch />
              </div>
              <h3>No products found</h3>
              <p>Try adjusting your filters or search for something else</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default Products;
