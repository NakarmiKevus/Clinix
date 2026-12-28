import axios from "axios";
import { useEffect, useState } from "react";
import SearchBar from "../SearchBar";
import Pagination from "../Pagination";

type Patients = {
  id: number;
  full_name: string;
  email: string;
  phone_number: string;
  address: string;
  registration_type: string;
  registered_by: {
    full_name: string;
  };
};
function AllPatient() {
  const [patients, setPatients] = useState<Patients[]>([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const userPerPage = 6;

  useEffect(() => {
    async function getPatient() {
      setLoading(true);

      try {
        const response = await axios.get("/api/v1/patients", {
          withCredentials: true,
        });
        setPatients(response.data.patients);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    getPatient();
  }, []);

  const filteredPatients = patients.filter((patient) => {
    return (
      patient.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      patient.email?.toLowerCase().includes(search.toLowerCase()) ||
      patient.phone_number?.toLowerCase().includes(search.toLowerCase())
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
          All patients
        </h1>
        <p className="mt-2 text-gray-500">
          View and manage patients registered in the Clinix workspace.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="overflow-x-auto rounded-lg bg-white">
          <SearchBar
            search={search}
            setSearch={setSearch}
            placeholder="Search patients..."
          />
          <table className="w-full border-collapse text-left">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  Patient ID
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
                  Address
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  Registration type
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  Registered by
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
                    {patient.address || "—"}
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold text-[#126B82]">
                    {patient.registration_type}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {patient.registered_by?.full_name || "—"}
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
export default AllPatient;
