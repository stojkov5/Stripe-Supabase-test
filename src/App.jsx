import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import Auth from "./pages/Auth";
import Landing from "./pages/Landing";
import Success from "./pages/Success";
import Cancel from "./pages/Cancel";

function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  const path = window.location.pathname;

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  if (loading) return <p style={{ padding: 40 }}>Loading...</p>;

  if (path === "/success") return <Success />;
  if (path === "/cancel") return <Cancel />;

  return session ? <Landing /> : <Auth />;
}

export default App;