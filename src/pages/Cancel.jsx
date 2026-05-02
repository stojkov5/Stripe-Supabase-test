export default function Cancel() {
  return (
    <div style={styles.page}>
      <h1>Payment Cancelled ❌</h1>
      <p>You cancelled the payment.</p>
      <a href="/">Back to shop</a>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial",
  },
};