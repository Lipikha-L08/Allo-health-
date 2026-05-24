"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();

        // 🧠 FIX: handle different API formats
        const list = Array.isArray(data)
          ? data
          : data.data || [];

        setProducts(list);
      } catch (err) {
        console.error(err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const reserve = async (id: string) => {
    const res = await fetch("/api/reserve", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId: id,
        quantity: 1,
      }),
    });

    const data = await res.json();
    alert(data.success ? "Reserved!" : "Failed");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🛍️ Product Store</h1>

      {loading ? (
        <p style={styles.loading}>Loading products...</p>
      ) : products.length === 0 ? (
        <p style={styles.empty}>No products found</p>
      ) : (
        <div style={styles.grid}>
          {products.map((p) => (
            <div key={p.id} style={styles.card}>
              <h2>{p.name}</h2>
              <p>Stock: {p.stock}</p>

              <button style={styles.button} onClick={() => reserve(p.id)}>
                Reserve 🚀
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles: any = {
  container: {
    padding: "30px",
    fontFamily: "Arial",
    background: "linear-gradient(to right, #667eea, #764ba2)",
    minHeight: "100vh",
    color: "white",
  },
  title: {
    textAlign: "center",
    fontSize: "32px",
    marginBottom: "20px",
  },
  loading: {
    textAlign: "center",
  },
  empty: {
    textAlign: "center",
    color: "yellow",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px",
  },
  card: {
    background: "white",
    color: "black",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  button: {
    marginTop: "10px",
    padding: "8px 12px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};