export default function StatusBadge({ verified = false, children }) {
  return (
    <span className={`status-badge ${verified ? "verified" : "standard"}`}>
      {verified ? "✓ Verified" : children || "Community listing"}
    </span>
  );
}
