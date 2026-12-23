import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import CategoryFilter from "../components/CategoryFilter";
import "../styles/Pages.css";
export default function Filters() {
  const [category, setCategory] = useState("All");
  const [when, setWhen] = useState("Any day");
  const [verified, setVerified] = useState(false);
  const navigate = useNavigate();
  function apply() {
    sessionStorage.setItem(
      "garageFilters",
      JSON.stringify({ category, when, verified }),
    );
    navigate("/explore");
  }
  return (
    <>
      <Navbar />
      <main className="page-container narrow-page">
        <Link to="/explore" className="back-link">
          ← Back to explore
        </Link>
        <h1 className="page-heading">Filters & Search</h1>
        <section className="content-card">
          <h2 className="section-title">When are you hunting?</h2>
          <div className="toolbar">
            {["Any day", "Today", "Tomorrow", "This weekend"].map((x) => (
              <button
                key={x}
                className={`filter-chip ${when === x ? "selected" : ""}`}
                onClick={() => setWhen(x)}
              >
                {x}
              </button>
            ))}
          </div>
          <h2 className="section-title">Treasure categories</h2>
          <CategoryFilter value={category} onChange={setCategory} />
          <label className="check-row">
            <input
              type="checkbox"
              checked={verified}
              onChange={(e) => setVerified(e.target.checked)}
            />{" "}
            Show verified listings only
          </label>
          <div className="hero-actions">
            <button className="primary-btn" onClick={apply}>
              Apply filters
            </button>
            <button
              className="secondary-btn"
              onClick={() => {
                setCategory("All");
                setWhen("Any day");
                setVerified(false);
              }}
            >
              Reset
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
