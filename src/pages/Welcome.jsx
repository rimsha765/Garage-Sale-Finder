import { Link } from "react-router-dom";
import { MapPin, Search, ShieldCheck } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/Pages.css";
export default function Welcome() {
  return (
    <>
      <Navbar />
      <main className="page-container">
        <section className="hero">
          <div>
            <span className="eyebrow">Your neighborhood treasure hunt</span>
            <h1>Discover hidden treasures just around the corner.</h1>
            <p className="muted">
              Find local garage sales, explore unique finds and make a day of
              discovering your neighborhood.
            </p>
            <div className="hero-actions">
              <Link to="/explore" className="primary-btn">
                <Search size={18} /> Explore nearby sales
              </Link>
              <Link to="/map" className="secondary-btn">
                <MapPin size={18} /> Open map
              </Link>
            </div>
            <p className="welcome-trust">
              <ShieldCheck size={16} /> Community listings with clear details.
            </p>
          </div>
          <div className="hero-art" aria-label="Illustration of a garage sale">
            🪑 🪴 🏷️
          </div>
        </section>
        <section className="welcome-features">
          <div>
            <MapPin />
            <h3>Sales near you</h3>
            <p>Explore listings on a neighborhood map.</p>
          </div>
          <div>
            <Search />
            <h3>Find your kind of treasure</h3>
            <p>Browse by category and sale date.</p>
          </div>
          <div>
            <ShieldCheck />
            <h3>Shop with confidence</h3>
            <p>Review seller and listing information.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
