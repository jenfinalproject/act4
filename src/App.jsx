import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

/* 🎨 Soft Green & Peach Styles */
const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(135deg, #d4f7dc, #ffe5b4)", // soft green to peach
    minHeight: "100vh",
    padding: "20px",
  },
  nav: {
    display: "flex",
    gap: "15px",
    background: "#ffffffcc",
    padding: "12px 20px",
    borderRadius: "12px",
    marginBottom: "20px",
    fontWeight: "bold",
  },
  card: {
    background: "#ffffffee",
    padding: "20px",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    margin: "5px 5px 5px 0",
    borderRadius: "8px",
    border: "1px solid #aaa",
    width: "150px",
  },
  button: {
    padding: "8px 14px",
    margin: "5px",
    borderRadius: "10px",
    border: "none",
    background: "#55aa77", // soft green button
    color: "white",
    cursor: "pointer",
  },
  flexRow: { display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "center" },
  table: { width: "100%", marginTop: "15px", borderCollapse: "collapse" },
  th: { background: "#ffe5b4", padding: "10px" },
  td: { padding: "8px", textAlign: "left", borderBottom: "1px solid #ccc" },
};

/* 🧭 Navigation */
function Navigation() {
  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <Link to="/">Home</Link>
        <Link to="/price-checker">Price Checker</Link>
        <Link to="/api-practice">API Practice</Link>
      </nav>
      <Outlet />
    </div>
  );
}

/* 🏠 HomePage */
function HomePage() {
  useEffect(() => { document.title = "Home"; }, []);
  return (
    <div style={styles.card}>
      <h2>React Concepts Overview</h2>
      <p><b>Conditional Rendering:</b> Show or hide UI elements based on conditions.</p>
      <p><b>useEffect:</b> Handles side effects like API calls and updating document title.</p>
      <p><b>Routing:</b> BrowserRouter, Routes, Route, and Link control page navigation.</p>
    </div>
  );
}

/* 💰 Price Checker */
function ProductDetails({ setBill }) {
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");

  const calculate = () => setBill({ name, qty, price, total: qty * price });
  const reset = () => { setName(""); setQty(""); setPrice(""); setBill(null); };

  return (
    <div style={styles.flexRow}>
      <input style={styles.input} placeholder="Product Name" value={name} onChange={e => setName(e.target.value)} />
      <input style={styles.input} type="number" placeholder="Quantity" value={qty} onChange={e => setQty(e.target.value)} />
      <input style={styles.input} type="number" placeholder="Unit Price" value={price} onChange={e => setPrice(e.target.value)} />
      <div>
        <button style={styles.button} onClick={calculate}>Calculate</button>
        <button style={{ ...styles.button, background: "#ffaa66" }} onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

function BillingDetails({ bill }) {
  if(!bill) return null;
  return (
    <div style={{ marginTop: 15 }}>
      <h3>Billing Details</h3>
      <div style={styles.flexRow}>
        <p>Product: {bill.name}</p>
        <p>Quantity: {bill.qty}</p>
        <p>Unit Price: {bill.price}</p>
        <h4>Total: {bill.total}</h4>
      </div>
    </div>
  );
}

function PriceChecker() {
  const [bill, setBill] = useState(null);
  useEffect(() => { document.title = "Price Checker"; }, []);
  return (
    <div style={styles.card}>
      <h2>Price Checker</h2>
      <ProductDetails setBill={setBill} />
      {bill && <BillingDetails bill={bill} />}
    </div>
  );
}

/* 🌐 API Practice */
function ApiPractice() {
  const API = "https://jsonplaceholder.typicode.com/posts";
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ title: "", body: "" });
  const [editId, setEditId] = useState(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    document.title = "API Functionality";
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API);
      setPosts(res.data.slice(0, 5));
    } catch {
      setError("Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  const submit = async () => {
    try {
      setStatus("Submitting...");
      const res = await axios.post(API, form);
      setPosts([res.data, ...posts]);
      setForm({ title: "", body: "" });
      setStatus("Submitted successfully");
    } catch {
      setStatus("Submit error");
    }
  };

  const update = async () => {
    try {
      setStatus("Updating...");
      const res = await axios.put(`${API}/${editId}`, form);
      setPosts(posts.map(p => (p.id === editId ? res.data : p)));
      setEditId(null);
      setForm({ title: "", body: "" });
      setStatus("Updated successfully");
    } catch {
      setStatus("Update error");
    }
  };

  const remove = async (id) => {
    try {
      setStatus("Deleting...");
      await axios.delete(`${API}/${id}`);
      setPosts(posts.filter(p => p.id !== id));
      setStatus("Deleted successfully");
    } catch {
      setStatus("Delete error");
    }
  };

  return (
    <div style={styles.card}>
      <h2>API Practice</h2>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <div style={styles.flexRow}>
        <input style={styles.input} placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        <input style={styles.input} placeholder="Body" value={form.body} onChange={e => setForm({ ...form, body: e.target.value })} />
        {editId ? <button style={styles.button} onClick={update}>Update</button> : <button style={styles.button} onClick={submit}>Submit</button>}
      </div>

      <p>{status}</p>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Title</th>
            <th style={styles.th}>Body</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td style={styles.td}>{post.title}</td>
              <td style={styles.td}>{post.body}</td>
              <td style={styles.td}>
                <button style={styles.button} onClick={() => { setEditId(post.id); setForm({ title: post.title, body: post.body }); }}>Edit</button>
                <button style={{ ...styles.button, background: "#ffaa66" }} onClick={() => remove(post.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* 🚀 Main App */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigation />}>
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
          <Route path="api-practice" element={<ApiPractice />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

/* --- Render App --- */
ReactDOM.createRoot(document.getElementById("root")).render(<App />);