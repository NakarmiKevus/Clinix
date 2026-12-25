import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

type Doctor = {
  id: number;
  user_id: number;
  full_name: string;
  specialization: string;
  experience_years: number;
};

type DoctorCardProps = {
  limit?: number;
  selectedSpecialization?: string;
  searchedDoctor?: string;
};

function DoctorCard({
  limit,
  selectedSpecialization = "",
  searchedDoctor = "",
}: DoctorCardProps) {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getDoctorInfo() {
      setLoading(true);

      try {
        const response = await axios.get("/api/v1/doctors", {
          withCredentials: true,
        });

        setDoctors(response.data.doctors);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    getDoctorInfo();
  }, []);

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSpecialization =
      selectedSpecialization === "" ||
      doctor.specialization === selectedSpecialization;

    const matchesSearch = doctor.full_name
      .toLowerCase()
      .includes(searchedDoctor.toLowerCase());

    return matchesSpecialization && matchesSearch;
  });

  const displayedDoctors =
    limit !== undefined ? filteredDoctors.slice(0, limit) : filteredDoctors;

  const cardColors = ["bg-[#E6F3F2]", "bg-[#E3F3ED]", "bg-[#FFF0E7]"];

  if (loading) {
    return <p className="text-gray-500">Loading doctors...</p>;
  }

  if (doctors.length === 0) {
    return <p className="text-gray-500">No doctors available.</p>;
  }

  if (filteredDoctors.length === 0) {
    return <p className="text-gray-500">No doctors available.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ">
      {displayedDoctors.map((doctor, index) => {
        const initials = doctor.full_name
          .split(" ")
          .map((name) => name[0])
          .join("")
          .slice(0, 2)
          .toUpperCase();

        return (
          <div
            key={doctor.id}
            className="overflow-hidden rounded-xl border border-gray-200 cursor-pointer transition-all duration-300 hover:scale-[1.05]"
          >
            {/* Doctor Initials */}
            <div
              className={`flex h-28 items-center justify-center ${
                cardColors[index % cardColors.length]
              }`}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-lg font-semibold text-teal-800 shadow-sm">
                {initials}
              </div>
            </div>

            {/* Doctor Information */}
            <div className="px-4 py-3">
              <p className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-teal-700">
                {doctor.specialization}
              </p>

              <p className="mt-1 font-manrope text-base font-semibold text-gray-900">
                Dr.{doctor.full_name}
              </p>

              <p className="mt-1 text-xs text-gray-500">
                {doctor.experience_years} years of clinical experience
              </p>
            </div>

            {/* Card Footer */}
            <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3">
              <span className="text-xs font-semibold text-green-700">
                Available
              </span>

              <Link
                to={`/doctors/${doctor.id}`}
                className="text-xs font-semibold text-teal-700 transition-colors hover:text-teal-900"
              >
                View profile
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default DoctorCard;
