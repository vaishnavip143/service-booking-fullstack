export default function TodayBookings({ bookings, disabled }) {
  const cardStyle = {
    padding: "20px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  };

  if (disabled) return <div style={cardStyle}>🔒 Complete profile to see bookings</div>;
  if (!bookings || bookings.length === 0) return <div style={cardStyle}>No bookings yet</div>;

  return (
    <div style={cardStyle}>
      <h3>Today's Bookings</h3>
      {bookings.map((b, idx) => (
        <p key={idx}>
          {b.customerName} booked {b.serviceName} on {new Date(b.date).toLocaleDateString()}
        </p>
      ))}
    </div>
  );
}
