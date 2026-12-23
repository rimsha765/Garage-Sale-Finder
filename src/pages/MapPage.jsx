import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import MapView from "../components/MapView";
import { sales } from "../data/sales";
import { Link } from "react-router-dom";
import "../styles/Pages.css";
export default function MapPage() {
  return (
    <>
      <Navbar />
      <main className="page-container">
        <span className="eyebrow">Explore geographically</span>
        <h1 className="page-heading">Sales near you</h1>
        <p className="muted">
          Select a map pin to see the sale and open its details.
        </p>
        <MapView items={sales} />
        <h2 className="section-title">Sales on this map</h2>
        <div className="map-sale-links">
          {sales.map((s) => (
            <Link key={s.id} to={`/sale/${s.id}`} className="map-sale-link">
              <strong>{s.title}</strong>
              <span>
                {s.address} · {s.distance}
              </span>
            </Link>
          ))}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
