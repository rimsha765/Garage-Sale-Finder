import { useParams, Link } from "react-router-dom";
import { MapPin, CalendarDays, Clock3, ShieldCheck, Flag } from "lucide-react";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import StatusBadge from "../components/StatusBadge";
import { sales } from "../data/sales";
import "../styles/Pages.css";
export default function SaleDetails() {
  const { id } = useParams();
  const sale = sales.find((s) => s.id === id);
  if (!sale)
    return (
      <>
        <Navbar />
        <main className="page-container">
          <h1>Sale not found</h1>
          <Link to="/explore">Back to sales</Link>
        </main>
      </>
    );
  return (
    <>
      <Navbar />
      <main className="page-container">
        <Link to="/explore" className="back-link">
          ← Back to nearby sales
        </Link>
        <h1 className="page-heading">Sale Details</h1>
        <div className="detail-layout">
          <section>
            <div className="detail-image">
              {sale.image ? <img src={sale.image} alt={sale.title} /> : "🏷️"}
            </div>
            <StatusBadge verified={sale.verified} />
            <h2 className="section-title">{sale.title}</h2>
            <p className="muted">{sale.description}</p>
            <h3 className="section-title">Sale information</h3>
            <div className="detail-list">
              <div>
                <CalendarDays />
                {sale.date}
              </div>
              <div>
                <Clock3 />
                {sale.time}
              </div>
              <div>
                <MapPin />
                {sale.address}
              </div>
              <div>
                <ShieldCheck />
                {sale.verified ? "Verified listing" : "Community listing"}
              </div>
            </div>
            <Link className="secondary-btn" to={`/report/${sale.id}`}>
              <Flag size={16} /> Report listing
            </Link>
          </section>
          <aside className="content-card">
            <span className="eyebrow">Entry</span>
            <h2 className="section-title">{sale.price}</h2>
            <p className="muted">
              Please check the sale details before visiting.
            </p>
            <Link className="primary-btn full-btn" to="/map">
              View on map
            </Link>
          </aside>
        </div>
      </main>
      <BottomNav />
    </>
  );
}
