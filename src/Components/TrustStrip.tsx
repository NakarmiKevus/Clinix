import { useEffect, useState } from "react";
import Summary from "./Summary";
import axios from "axios";

function TrustStrip() {
  const [specialists, setSpecialists] = useState("0");
  const [doctors, setDoctors] = useState("0");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getLandingStats() {
      setLoading(true);

      try {
        const [specializationResponse, doctorResponse] = await Promise.all([
          axios.get("/api/v1/specializations", {
            withCredentials: true,
          }),
          axios.get("/api/v1/doctors", {
            withCredentials: true,
          }),
        ]);

        setSpecialists(
          `${specializationResponse.data.specializations.length}+`,
        );

        setDoctors(`${doctorResponse.data.doctors.length}+`);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    getLandingStats();
  }, []);

  return (
    <section className="w-full bg-[#E7EDEF] py-8">
      <div className="max-w-7xl mx-auto px-4">
        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Summary value="20+" title="Total active users" />
            <Summary value={specialists} title="Medical specialties" />
            <Summary value={doctors} title="Experienced doctors" />
            <Summary value="One place" title="For your care journey" />
          </div>
        )}
      </div>
    </section>
  );
}

export default TrustStrip;
