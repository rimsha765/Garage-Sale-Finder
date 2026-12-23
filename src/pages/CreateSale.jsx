import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Pages.css";

export default function CreateSale() {
  const [form, setForm] = useState({
    title: "",
    address: "",
    date: "",
    start: "",
    end: "",
    description: "",
    category: "Clothing",
    price: "",
    image: "",
  });
  const [message, setMessage] = useState("");
  const [preview, setPreview] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Image file select karne par
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm({ ...form, image: reader.result });
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  async function submit(e) {
    e.preventDefault();
    if (!form.title || !form.address || !form.date) {
      setMessage("Please complete the sale title, address and date.");
      return;
    }
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/sales', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("Sale Post ho gayi! Database me save ho gayi!");
      } else {
        setMessage(data.message || "Post fail");
      }
    } catch (err) {
      setMessage("Backend connect nahi ho raha");
    }
  }

  return (
    <>
      <Navbar />
      <main className="page-container narrow-page">
        <span className="eyebrow">Share with your neighborhood</span>
        <h1 className="page-heading">Create a Sale</h1>
        <form className="content-card" onSubmit={submit}>
          <h2 className="section-title">Sale details</h2>
          <div className="form-field">
            <label>Sale title *</label>
            <input className="input" name="title" value={form.title} onChange={change} placeholder="e.g. Family garage sale" />
          </div>

          {/* YAHAN CATEGORY A GAYI */}
          <div className="form-field">
            <label>Category *</label>
            <select className="input" name="category" value={form.category} onChange={change}>
              <option value="Clothing">Clothing</option>
              <option value="Furniture">Furniture</option>
              <option value="Electronics">Electronics</option>
              <option value="Toys">Toys</option>
              <option value="Home & Garden">Home & Garden</option>
            </select>
          </div>

          <div className="form-field">
            <label>Price</label>
            <input className="input" name="price" value={form.price} onChange={change} placeholder="e.g. 500" />
          </div>

          {/* YAHAN IMAGE A GAYI */}
          <div className="form-field">
            <label>Sale Image</label>
            <input className="input" type="file" accept="image/*" onChange={handleImage} />
            {preview && <img src={preview} alt="preview" style={{ width: "100%", maxHeight: "200px", objectFit: "cover", marginTop: "10px", borderRadius: "10px" }} />}
          </div>

          <div className="form-field">
            <label>Sale location *</label>
            <input className="input" name="address" value={form.address} onChange={change} placeholder="Street address or area" />
          </div>
          <div className="two-col">
            <div className="form-field">
              <label>Date *</label>
              <input className="input" type="date" name="date" value={form.date} onChange={change} />
            </div>
            <div className="form-field">
              <label>Start time</label>
              <input className="input" type="time" name="start" value={form.start} onChange={change} />
            </div>
          </div>
          <div className="form-field">
            <label>End time</label>
            <input className="input" type="time" name="end" value={form.end} onChange={change} />
          </div>
          <div className="form-field">
            <label>Description</label>
            <textarea className="input" rows="4" name="description" value={form.description} onChange={change} placeholder="What treasures will visitors find?" />
          </div>
          {message && <p className="form-message">{message}</p>}
          <button className="primary-btn" type="submit">Save sale listing</button>
        </form>
      </main>
    </>
  );
}