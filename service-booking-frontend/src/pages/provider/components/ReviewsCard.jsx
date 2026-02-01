export default function ReviewsCard({ reviews, disabled }) {
  const cardStyle = {
    padding: "20px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  };

  if (disabled) return <div style={cardStyle}>🔒 Reviews available after profile completion</div>;
  if (!reviews || reviews.length === 0) return <div style={cardStyle}>No reviews yet</div>;

  return (
    <div style={cardStyle}>
      <h3>Reviews</h3>
      {reviews.map((r, idx) => (
        <p key={idx}><strong>{r.customerName}:</strong> {r.comment}</p>
      ))}
    </div>
  );
}
