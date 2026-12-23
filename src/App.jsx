import { Routes, Route, Navigate } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Explore from "./pages/Explore";
import MapPage from "./pages/MapPage";
import SaleDetails from "./pages/SaleDetails";
import Filters from "./pages/Filters";
import CreateSale from "./pages/CreateSale";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ReportListing from "./pages/ReportListing";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/map" element={<MapPage />} />
      <Route path="/sale/:id" element={<SaleDetails />} />
      <Route path="/filters" element={<Filters />} />
      <Route path="/create-sale" element={<CreateSale />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />}/>
      <Route path="/report/:id" element={<ReportListing />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}