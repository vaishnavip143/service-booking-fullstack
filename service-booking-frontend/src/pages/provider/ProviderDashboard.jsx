import { useEffect, useState } from "react";
import {
  getProfile,
  getProfileCompletion,
  getServices,
  getWorkingHours,
} from "../../features/api/providerService";


import ProviderOverview from "./components/ProviderOverview";
import ProfileCompletion from "./components/ProfileCompletion";
import ProviderServices from "./components/ProviderServices";
import WorkingHours from "./components/WorkingHours";

export default function ProviderDashboard() {
  const [profile, setProfile] = useState(null);
  const [completion, setCompletion] = useState(null);
  const [services, setServices] = useState([]);
  const [hours, setHours] = useState([]);

  const loadDashboard = async () => {
    const p = await getProfile();
    const c = await getProfileCompletion();
    const s = await getServices();
    const h = await getWorkingHours();

    setProfile(p.data);
    setCompletion(c.data);
    setServices(s.data);
    setHours(h.data);
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Provider Dashboard</h2>

      <ProviderOverview profile={profile} />
      <ProfileCompletion completion={completion} />

      <ProviderServices services={services} reload={loadDashboard} />
      <WorkingHours hours={hours} reload={loadDashboard} />

      {!completion?.completed && (
        <p style={{ color: "orange" }}>
          Complete profile by adding services & working hours
        </p>
      )}
    </div>
  );
}
