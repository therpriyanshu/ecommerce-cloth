import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar";
import SidebarFilters from "../components/SidebarFilters";
import ProductGrid from "../components/ProductGrid";
import Footer from "../components/Footer";
import { getToken } from "../utils/auth";
import "../styles/layout.css";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const token = getToken();

      const res = await api.get("/products", {
        headers: { authorization: `Bearer ${token}` },
      });

      setProducts(res.data.data);
      setFiltered(res.data.data);
    };

    fetchData();
  }, []);

  useEffect(() => {
    let temp = [...products];

    if (selectedPrice) temp = temp.filter((p) => p.price <= selectedPrice);
    if (selectedSize) temp = temp.filter((p) => p.sizes.includes(selectedSize));
    if (selectedColor)
      temp = temp.filter((p) => p.color.includes(selectedColor));

    setFiltered(temp);
  }, [selectedPrice, selectedSize, selectedColor, products]);

  return (
    <>
      <Navbar />

      <div className="layout">
        <SidebarFilters
          selectedSize={selectedSize}
          setSelectedSize={setSelectedSize}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          selectedPrice={selectedPrice}
          setSelectedPrice={setSelectedPrice}
        />

        <ProductGrid products={filtered} />
      </div>

      <Footer />
    </>
  );
}
