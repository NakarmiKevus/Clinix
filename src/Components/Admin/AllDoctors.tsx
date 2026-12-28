import axios from "axios";
import { useEffect, useState } from "react";
import SearchBar from "../SearchBar";
import Pagination from "../Pagination";

type Doctors = {
  id: number;
  full_name: string;
  email: string;
  specialization: string;
  experience_years: string;
  license_number: string;
  qualification: string;
  phone_number: string;
};
function AllDoctor() {
  const [doctors, setDoctors] = useState<Doctors[]>([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const userPerPage = 5;

  useEffect(() => {
    async function getPatient() {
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

    getPatient();
  }, []);

  const filteredPatients = doctors.filter((doctor) => {
    return (
      doctor.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      doctor.email?.toLowerCase().includes(search.toLowerCase()) ||
      doctor.phone_number?.toLowerCase().includes(search.toLowerCase())
    );
  });

  const totalPages = Math.ceil(filteredPatients.length / userPerPage);
  const startIndex = (currentPage - 1) * userPerPage;

  const currentPatients = filteredPatients.slice(
    startIndex,
    startIndex + userPerPage,
  );

  if (loading) {
    return <p>Loading...</p>;
  }
  return (
    <div className="bg-[#E7EDEF] p-6 flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <p className="font-manrope text-xs sm:text-sm font-semibold tracking-[0.2em] text-gray-500">
          CLINIX WORKSPACE
        </p>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl leading-tight font-manrope font-extrabold">
          Doctor management
        </h1>
        <p className="mt-2 text-gray-500">
          Manage doctor profiles and associated accounts.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="overflow-x-auto rounded-lg bg-white">
          <SearchBar
            search={search}
            setSearch={setSearch}
            placeholder="Search doctors..."
          />
          <table className="w-full border-collapse text-left">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  Doctor ID
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  Full name
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  Email
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  Phone number
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  Specialization
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  Experience Years
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  License Number
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  Qualification
                </th>
              </tr>
            </thead>
            <tbody>
              {currentPatients.map((patient) => (
                <tr
                  key={patient.id}
                  className="border-b border-gray-100 last:border-b-0"
                >
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {patient.id}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {patient.full_name}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {patient.email}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {patient.phone_number || "—"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {patient.specialization || "—"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {patient.experience_years} years
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {patient.license_number}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {patient.qualification}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              setCurrentPage={setCurrentPage}
            />
          )}

          {filteredPatients.length === 0 && (
            <p className="px-4 py-6 text-center text-sm text-gray-500">
              No patients found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
export default AllDoctor;
