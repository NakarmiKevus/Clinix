import { Search } from "lucide-react";
import DoctorCard from "../Components/DoctorCard";
import { useEffect, useState } from "react";
import axios from "axios";

type Specialization = {
  id: number;
  name: string;
};

function Doctors() {
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [selectedSpecialization, setSelectedSpecialization] = useState("");
  const [searchedDoctor, setSearchDoctor] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getSpecialization() {
      setLoading(true);
      try {
        const response = await axios.get("/api/v1/specializations", {
          withCredentials: true,
        });
        setSpecializations(response.data.specializations);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
    getSpecialization();
  }, []);

  if (loading) {
    return <p className="text-gray-500">Loading doctors...</p>;
  }

  return (
    <section className="w-full py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col gap-4">
          <div>
            <p className="font-manrope text-xs sm:text-sm font-semibold tracking-[0.2em] text-gray-500">
              OUR CARE TEAM
            </p>
            <h2 className="flex flex-col text-4xl sm:text-5xl lg:text-6xl leading-tight font-manrope font-bold">
              Meet your
              <span className="font-normal font-playfair text-[#126B82]">
                doctors.
              </span>
            </h2>
            <p className="text-gray-500">
              Find a specialist who understands you and your health needs.
            </p>
          </div>
          <div className="flex justify-between gap-2">
            <div className="flex flex-2 items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#126B82]">
              <Search className="h-5 w-5 text-gray-400" />

              <input
                type="text"
                placeholder="Search doctors or specialties..."
                value={searchedDoctor}
                onChange={(e) => setSearchDoctor(e.target.value)}
                className="w-full outline-none text-sm"
              />
            </div>
            <select
              id="specialization"
              value={selectedSpecialization}
              onChange={(e) => setSelectedSpecialization(e.target.value)}
              className="border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#126B82]"
            >
              <option value="" className="">
                Select Specialization
              </option>
              {specializations.map((specialization) => (
                <option key={specialization.id} value={specialization.name}>
                  {specialization.name}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-10">
            <DoctorCard
              selectedSpecialization={selectedSpecialization}
              searchedDoctor={searchedDoctor}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
export default Doctors;
