import "../styles/product.css";

const Filters = ({
  selectedPrice,
  setSelectedPrice,
  selectedSize,
  setSelectedSize,
  selectedColor,
  setSelectedColor,
  sortOrder,
  setSortOrder,
}) => {
  return (
    <div className="filters">
      <select
        value={selectedPrice}
        onChange={(e) => setSelectedPrice(e.target.value)}
      >
        <option value="">Price</option>
        <option value="499">Below ₹499</option>
        <option value="599">Below ₹599</option>
        <option value="999">Below ₹999</option>
      </select>

      <select
        value={selectedSize}
        onChange={(e) => setSelectedSize(e.target.value)}
      >
        <option value="">Size</option>
        <option value="S">S</option>
        <option value="M">M</option>
        <option value="L">L</option>
        <option value="XL">XL</option>
      </select>

      <select
        value={selectedColor}
        onChange={(e) => setSelectedColor(e.target.value)}
      >
        <option value="">Color</option>
        <option value="red">Red</option>
        <option value="blue">Blue</option>
        <option value="green">Green</option>
      </select>

      <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
        <option value="">Sort</option>
        <option value="low">Price Low → High</option>
        <option value="high">Price High → Low</option>
      </select>
    </div>
  );
};

export default Filters;
