import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { sales } from "../data/sales";
import "../styles/Pages.css";
export default function ReportListing() {
  const { id } = useParams();
  const sale = sales.find((s) => s.id === id);
  const [reason, setReason] = useState("Incorrect information");
  const [details, setDetails] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <>
      <Navbar />
      <main className="page-container narrow-page">
        <Link to={`/sale/${id}`} className="back-link">
          ← Back to sale
        </Link>
        <section className="content-card">
          <span className="eyebrow">Community safety</span>
          <h1 className="page-heading">
            Report Incorrect or Inappropriate Listing
          </h1>
          {sale && <p className="muted">Listing: {sale.title}</p>}
          {sent ? (
            <div className="success-panel">
              <h2>Report received</h2>
              <p>Thank you for helping keep the community useful and safe.</p>
            </div>
          ) : (
            <>
              <div className="form-field">
                <label>Why are you reporting this listing?</label>
                <select
                  className="input"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                >
                  <option>Incorrect information</option>
                  <option>Sale has ended</option>
                  <option>Spam or misleading</option>
                  <option>Inappropriate content</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-field">
                <label>Additional details (optional)</label>
                <textarea
                  className="input"
                  rows="4"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us more..."
                />
              </div>
              <button className="primary-btn" onClick={() => setSent(true)}>
                Submit report
              </button>
            </>
          )}
        </section>
      </main>
    </>
  );
}
