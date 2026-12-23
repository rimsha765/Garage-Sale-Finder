import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function submit(e) {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('token', data.token);
        window.location.href = "/";
      } else {
        setMessage(data.message || "Login failed");
      }
    } catch (err) {
      setMessage("Backend error: " + err.message);
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '60px auto', padding: '20px', textAlign: 'center' }}>
      <h2>Welcome Back</h2>
      <p>Sign in to Garage Sale Finder</p>
      
      <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' }}>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }} />
        <button type="submit" style={{ padding: '10px', background: '#0f766e', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Sign In</button>
      </form>

      {message && <p style={{ color: 'red', marginTop: '10px' }}>{message}</p>}
      
      <p style={{ marginTop: '15px' }}>Don't have account? <Link to="/register">Register</Link></p>
    </div>
  );
}