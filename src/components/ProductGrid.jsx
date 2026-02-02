import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  return (
    <div className="grid">
      {products.map((item, i) => (
        <ProductCard key={i} product={item} index={i} />
      ))}
    </div>
  );
}
