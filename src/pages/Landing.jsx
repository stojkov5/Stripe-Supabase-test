/* eslint-disable react-hooks/immutability */
import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

export default function Landing() {
  const [products, setProducts] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchProducts();
    getUser();
  }, []);

  const getUser = async () => {
    const { data } = await supabase.auth.getUser();
    setUser(data.user);
  };

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.log(error);
      return;
    }

    setProducts(data);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  // 🔥 STRIPE BUY
  const handleBuy = async (product) => {
    try {
      const response = await fetch(
        "http://localhost:4242/api/create-checkout-session",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            product: {
              ...product,
              userEmail: user?.email, // 👈 important
            },
          }),
        }
      );

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || "Something went wrong.");
      }
    } catch (error) {
      console.error(error);
      alert("Payment failed to start.");
    }
  };

  return (
    <div style={styles.page}>
      <nav style={styles.nav}>
        <h2>Art Stripe Test</h2>

        {user ? (
          <div style={styles.userBox}>
            <span>{user.email}</span>
            <button onClick={logout} style={styles.smallButton}>
              Logout
            </button>
          </div>
        ) : (
          <span>Not logged in</span>
        )}
      </nav>

      <section style={styles.hero}>
        <h1>Original Art Pieces</h1>
        <p>Testing Supabase + Stripe Checkout</p>
      </section>

      <section style={styles.grid}>
        {products.map((product) => (
          <article key={product.id} style={styles.card}>
            <img
              src={product.image_url}
              alt={product.title}
              style={styles.image}
            />

            <div style={styles.cardBody}>
              <h3>{product.title}</h3>
              <p>{product.description}</p>

              <strong>€{(product.price / 100).toFixed(2)}</strong>

              <button
                style={styles.buyButton}
                disabled={product.is_sold}
                onClick={() => handleBuy(product)}
              >
                {product.is_sold ? "Sold" : "Buy Now"}
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f1ec",
    fontFamily: "Arial, sans-serif",
    color: "#111",
  },
  nav: {
    padding: "20px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#fff",
    borderBottom: "1px solid #eee",
  },
  userBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  smallButton: {
    padding: "8px 14px",
    borderRadius: "8px",
    border: "none",
    background: "#111",
    color: "#fff",
    cursor: "pointer",
  },
  hero: {
    padding: "70px 20px",
    textAlign: "center",
  },
  grid: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "20px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "24px",
  },
  card: {
    background: "#fff",
    borderRadius: "18px",
    overflow: "hidden",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
  image: {
    width: "100%",
    height: "260px",
    objectFit: "cover",
  },
  cardBody: {
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  buyButton: {
    marginTop: "10px",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#111",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },
};