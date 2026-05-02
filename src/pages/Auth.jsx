import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function Auth() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    let result;

    if (mode === "register") {
      result = await supabase.auth.signUp({
        email,
        password,
      });
    } else {
      result = await supabase.auth.signInWithPassword({
        email,
        password,
      });
    }

    if (result.error) {
      setMessage(result.error.message);
    } else {
      setMessage(
        mode === "register"
          ? "Registration successful. Check your email to confirm your account."
          : "Login successful."
      );
    }

    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <form onSubmit={handleAuth} style={styles.card}>
        <h1>{mode === "login" ? "Login" : "Register"}</h1>

        <input
          style={styles.input}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
        />

        <button style={styles.button} disabled={loading}>
          {loading ? "Please wait..." : mode === "login" ? "Login" : "Register"}
        </button>

        {message && <p style={styles.message}>{message}</p>}

        <p style={styles.switchText}>
          {mode === "login" ? "No account?" : "Already have account?"}{" "}
          <button
            type="button"
            style={styles.linkButton}
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setMessage("");
            }}
          >
            {mode === "login" ? "Register" : "Login"}
          </button>
        </p>
      </form>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f4f1ec",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "380px",
    padding: "32px",
    background: "#fff",
    borderRadius: "18px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    fontSize: "15px",
  },
  button: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#111",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },
  message: {
    fontSize: "14px",
    color: "#555",
  },
  switchText: {
    fontSize: "14px",
    textAlign: "center",
  },
  linkButton: {
    border: "none",
    background: "transparent",
    color: "#111",
    fontWeight: "bold",
    cursor: "pointer",
    textDecoration: "underline",
  },
};