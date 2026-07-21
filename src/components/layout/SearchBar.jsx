import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchTerm.trim();
    if (query) {
      navigate(`/products?q=${encodeURIComponent(query)}`);
      setSearchTerm("");
    } else {
      navigate("/products");
    }
  };

  return (
    <form onSubmit={handleSearch} className="search-form" role="search">
      <div className="input-group">
        <input
          type="search"
          className="form-control"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search products"
        />
        <button type="submit" className="btn" title="Search" aria-label="Submit search">
          <FaSearch />
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
