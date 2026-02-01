import { useState } from "react";
import { addWorkingHour } from "../../../features/api/providerService";


export default function WorkingHours({ hours = [], reload }) {
  const [form, setForm] = useState({
    day: "",
    startTime: "",
    endTime: "",
  });

  const submit = async () => {
    try {
      if (!form.day || !form.startTime || !form.endTime) return;
      await addWorkingHour(form);
      setForm({ day: "", startTime: "", endTime: "" });
      if (typeof reload === "function") reload();
    } catch (err) {
      console.error("Failed to add working hour", err);
    }
  };

  return (
    <div className="card">
      <h3>Working Hours</h3>

      {hours.map((h) => (
        <p key={h.id ?? `${h.day}-${h.startTime}`}>
          {h.day}: {h.startTime} - {h.endTime}
        </p>
      ))}

      <input
        placeholder="Day"
        value={form.day}
        onChange={(e) => setForm({ ...form, day: e.target.value })}
      />
      <input
        type="time"
        value={form.startTime}
        onChange={(e) => setForm({ ...form, startTime: e.target.value })}
      />
      <input
        type="time"
        value={form.endTime}
        onChange={(e) => setForm({ ...form, endTime: e.target.value })}
      />

      <button onClick={submit}>Add Working Hour</button>
    </div>
  );
}
