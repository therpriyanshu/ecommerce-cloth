import "../styles/products.css";

export default function ProductCard({ product, index }) {
  const images = [
    "/images/shirt1.jpg",
    "/images/shirt2.jpg",
    "/images/shirt3.jpg",
    "/images/shirt4.jpg",
    "/images/shirt5.jpg",
  ];

  return (
    <div className="card">
      <img
        src={images[index % images.length]}
        alt="product"
        className="product-img"
      />

      <h3>{product.name}</h3>
      <p className="price">₹{product.price}</p>
    </div>
  );
}
