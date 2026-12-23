import { Link } from "react-router-dom";
import { MapPin, Clock3, CalendarDays } from "lucide-react";
import StatusBadge from "./StatusBadge";
import "../styles/SaleCard.css";
export default function SaleCard({ sale }) {
  return (
    <article className="sale-card">
      <Link to={`/sale/${sale.id}`} className="sale-photo">
        {sale.image ? (
          <img src={sale.image} alt={sale.title} />
        ) : (
          <div className="sale-photo-fallback">🏷️</div>
        )}
      </Link>
      <div className="sale-card-body">
        <StatusBadge verified={sale.verified} />
        <h3>
          <Link to={`/sale/${sale.id}`}>{sale.title}</Link>
        </h3>
        <div className="sale-meta">
          <CalendarDays size={14} />
          {sale.date} · {sale.time}
        </div>
        <div className="sale-meta">
          <MapPin size={14} />
          {sale.address} · {sale.distance}
        </div>
        <div className="sale-card-bottom">
          <strong>{sale.price}</strong>
          <Link className="text-link" to={`/sale/${sale.id}`}>
            View details →
          </Link>
        </div>
      </div>
    </article>
  );
}
