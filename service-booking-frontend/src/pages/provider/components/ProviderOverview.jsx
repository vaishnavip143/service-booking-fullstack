export default function ProviderOverview({ profile }) {
  if (!profile) return null;

  return (
    <div className="card">
      <h3>{profile.businessName || "New Provider"}</h3>
      <p>📍 {profile.address || "Address missing"}</p>
      <p>📞 {profile.phone || "Phone missing"}</p>
      <p>🧠 Experience: {profile.experience || 0} yrs</p>
    </div>
  );
}
