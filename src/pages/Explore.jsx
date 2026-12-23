import { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import Footer from "../components/Footer";
import SaleCard from "../components/SaleCard";
import CategoryFilter from "../components/CategoryFilter";
import SearchBar from "../components/SearchBar";
import { sales as dummySales } from "../data/sales";
import "../styles/Pages.css";

export default function Explore() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [realSales, setRealSales] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/sales")
      .then(res => res.json())
      .then(data => {
        const formatted = data.map(s => ({
          id: s._id,
          title: s.title,
          address: s.location || s.address,
          category: s.category || "All",
          image: s.image || s.imageUrl || "https://via.placeholder.com/300",
          date: s.date,
          price: s.price
        }));
        setRealSales(formatted);
      })
      .catch(err => console.log(err));
  }, []);

  const allSales = [...realSales, ...dummySales];

  const filtered = useMemo(
    () =>
      allSales.filter(
        (s) =>
          (category === "All" || s.category === category) &&
          `${s.title} ${s.address} ${s.category}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [query, category, allSales],
  );

  return (
    <>
      <Navbar />
      <main className="page-container">
        <span className="eyebrow">Explore your neighborhood</span>
        <h1 className="page-heading">Nearby garage sales</h1>
        <p className="muted">Find your next great secondhand discovery.</p>
        <div className="search-row">
          <SearchBar value={query} onChange={setQuery} />
          <Link className="secondary-btn" to="/filters">
            Filters
          </Link>
        </div>
        <CategoryFilter value={category} onChange={setCategory} />
        <div className="results-line">
          <strong>{filtered.length} sales found</strong>
          <Link to="/map">View map →</Link>
        </div>
        {filtered.length ? (
          <div className="sale-grid">
            {filtered.map((s) => (
              <SaleCard key={s.id} sale={s} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            No sales match your search. Try another keyword or category.
          </div>
        )}
      </main>
      <Footer />
      <BottomNav />
    </>
  );
}