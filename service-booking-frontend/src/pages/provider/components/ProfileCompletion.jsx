import { useState } from "react";
import { updateProfile } from "../../../features/api/providerService";

export default function ProfileCompletion({ completion, reloadDashboard }) {
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    businessName: "",
    address: "",
    phone: "",
    city: "",
    experience: "",
    bio: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    try {
      await updateProfile(formData);
      setEditing(false);
      reloadDashboard();
    } catch {
      alert("Profile update failed");
    }
  };

  if (!completion) return null;

  return (
    <div className="card">
      <h3>Profile Completion: {completion.percentage}%</h3>

      {!editing ? (
        <>
          <ul>
            <li>{completion.businessNameCompleted ? "✅" : "❌"} Business</li>
            <li>{completion.addressCompleted ? "✅" : "❌"} Address</li>
            <li>{completion.phoneCompleted ? "✅" : "❌"} Phone</li>
            <li>{completion.cityCompleted ? "✅" : "❌"} City</li>
            <li>{completion.experienceCompleted ? "✅" : "❌"} Experience</li>
            <li>{completion.bioCompleted ? "✅" : "❌"} Bio</li>
          </ul>

          {!completion.completed && (
            <button onClick={() => setEditing(true)}>Complete Profile</button>
          )}
        </>
      ) : (
        <>
          <input name="businessName" placeholder="Business Name" onChange={handleChange} />
          <input name="address" placeholder="Address" onChange={handleChange} />
          <input name="phone" placeholder="Phone" onChange={handleChange} />
          <input name="city" placeholder="City" onChange={handleChange} />
          <input name="experience" type="number" placeholder="Experience" onChange={handleChange} />
          <textarea name="bio" placeholder="Bio" onChange={handleChange} />

          <button onClick={submit}>Save</button>
          <button onClick={() => setEditing(false)}>Cancel</button>
        </>
      )}
    </div>
  );
}

