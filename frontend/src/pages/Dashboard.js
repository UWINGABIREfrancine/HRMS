export default function Dashboard() {
  return (
    <div style={{ padding: 32 }}>
      <h2>Welcome to SHRMS</h2>
      <p>Smart Human Resource Management System</p>
      <div style={{ display: "flex", gap: 16, marginTop: 24 }}>
        {["Departments", "Job Roles", "Employees", "Users"].map((item) => (
          <div key={item} style={styles.card}>{item}</div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: {
    padding: "24px 32px", background: "#1a73e8", color: "#fff",
    borderRadius: 8, fontWeight: "bold", fontSize: 16,
  },
};
