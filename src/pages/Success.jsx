export default function Success() {
  return (
    <div style={styles.page}>
      <h1>Payment Successful ✅</h1>
      <p>Your payment was completed. The order will be confirmed automatically.</p>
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