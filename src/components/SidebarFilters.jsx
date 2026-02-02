import { useState } from "react";
import "../styles/sidebar.css";

export default function SidebarFilters({
  selectedSize,
  setSelectedSize,
  selectedColor,
  setSelectedColor,
  selectedPrice,
  setSelectedPrice,
}) {
  const [showBrands, setShowBrands] = useState(true);
  const [showCollections, setShowCollections] = useState(true);
  const [showTags, setShowTags] = useState(true);

  const handleSizeClick = (size) => {
    setSelectedSize(selectedSize === size ? "" : size);
  };

  const handleColorClick = (color) => {
    setSelectedColor(selectedColor === color ? "" : color);
  };

  const handlePriceClick = (price) => {
    setSelectedPrice(selectedPrice === price ? "" : price);
  };

  const clearFilters = () => {
    setSelectedSize("");
    setSelectedColor("");
    setSelectedPrice("");
  };

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Filters</h2>

      <div className="section">
        <h4>Size</h4>
        <div className="size-box">
          {["S", "M", "XL"].map((s) => (
            <button
              key={s}
              className={selectedSize === s ? "active" : ""}
              onClick={() => handleSizeClick(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="section">
        <h4>Colors</h4>
        <div className="color-box">
          {["red", "blue", "green"].map((c) => (
            <span
              key={c}
              className={`dot ${c} ${selectedColor === c ? "selected" : ""}`}
              onClick={() => handleColorClick(c)}
            ></span>
          ))}
        </div>
      </div>

      <div className="section">
        <h4>Prices</h4>
        <div className="price-list">
          {[499, 599, 999].map((p) => (
            <p
              key={p}
              className={selectedPrice === p ? "active-price" : ""}
              onClick={() => handlePriceClick(p)}
            >
              Under ₹{p}
            </p>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="dropdown" onClick={() => setShowBrands(!showBrands)}>
          <h4>Brands</h4>
          <span>{showBrands ? "˄" : "˅"}</span>
        </div>

        {showBrands && (
          <div className="dropdown-items">
            {["Zara", "Levi's", "US-Polo"].map((b) => (
              <p key={b}>{b}</p>
            ))}
          </div>
        )}
      </div>

      <div className="section">
        <div
          className="dropdown"
          onClick={() => setShowCollections(!showCollections)}
        >
          <h4>Collections</h4>
          <span>{showCollections ? "˄" : "˅"}</span>
        </div>

        {showCollections && (
          <div className="dropdown-items">
            {["All Products", "New Arrivals", "Best Sellers"].map((c) => (
              <p key={c}>{c}</p>
            ))}
          </div>
        )}
      </div>

      <div className="section">
        <div className="dropdown" onClick={() => setShowTags(!showTags)}>
          <h4>Tags</h4>
          <span>{showTags ? "˄" : "˅"}</span>
        </div>

        {showTags && (
          <div className="tags">
            {["Fashion", "Casual", "Shirts", "Men Wear"].map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <button className="clear-btn" onClick={clearFilters}>
        Clear Filters
      </button>
    </div>
  );
}
