import React from "react";

export default function ProviderServices({ services = [], reload }) {
  return (
    <div className="card">
      <h3>Services</h3>
      {services.length === 0 && <p>No services added yet.</p>}
      {services.map((s) => (
        <p key={s.id ?? s.name}>{s.name}</p>
      ))}
    </div>
  );
}
