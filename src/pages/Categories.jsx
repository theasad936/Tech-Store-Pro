import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaHeadphones,
  FaMobileAlt,
  FaLaptop,
  FaClock,
  FaPlug,
  FaGamepad,
  FaTabletAlt,
  FaHome,
} from "react-icons/fa";
import { categoryMeta, getCategoryCount } from "../data/products";
import "../styles/Categories.css";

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

function Categories() {
  const categories = categoryMeta.map((cat) => ({
    ...cat,
    count: getCategoryCount(cat.name),
    icon: iconMap[cat.name] || FaPlug,
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="categories-page">
      <motion.section
        className="categories-header page-hero"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Browse Categories</h1>
        <p>Explore our full collection across {categories.length} tech categories</p>
      </motion.section>

      <motion.div
        className="categories-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.name}
              className="category-card"
              variants={itemVariants}
              whileHover={{ y: -8 }}
              style={{ borderTopColor: category.color }}
            >
              <div
                className="category-icon"
                style={{ backgroundColor: category.color }}
              >
                <Icon />
              </div>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <div className="category-footer">
                <span className="product-count">{category.count} products</span>
                <Link
                  to={`/products?category=${encodeURIComponent(category.name)}`}
                  className="category-link"
                >
                  Browse →
                </Link>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default Categories;
