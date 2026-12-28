import axios from "axios";
import { useEffect, useState } from "react";
import SearchBar from "../SearchBar";
import Pagination from "../Pagination";

type Medicines = {
  id: number;
  name: string;
  generic_name: string;
  brand_name: string;
  strength: string;
  dosage_form: string;
  description: string;
};
function MedicalCatalogue() {
  const [medicines, setMedicines] = useState<Medicines[]>([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const userPerPage = 5;

  useEffect(() => {
    async function getMedicine() {
      setLoading(true);

      try {
        const response = await axios.get("/api/v1/medicines", {
          withCredentials: true,
        });
        setMedicines(response.data.medicines);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    getMedicine();
  }, []);

  const filteredMedicines = medicines.filter((medicine) => {
    return (
      medicine.name?.toLowerCase().includes(search.toLowerCase()) ||
      medicine.generic_name?.toLowerCase().includes(search.toLowerCase()) ||
      medicine.brand_name?.toLowerCase().includes(search.toLowerCase())
    );
  });

  const totalPages = Math.ceil(filteredMedicines.length / userPerPage);
  const startIndex = (currentPage - 1) * userPerPage;

  const currentMedicines = filteredMedicines.slice(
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
          Medicine catalogue
        </h1>
        <p className="mt-2 text-gray-500">
          Browse the hospital's available medicine information.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="overflow-x-auto rounded-lg bg-white">
          <SearchBar
            search={search}
            setSearch={setSearch}
            placeholder="Search medicines, generic names, or brands..."
          />
          <table className="w-full border-collapse text-left">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  MEDICINE ID
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  MEDICINE
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  GENERIC NAME
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  BRAND
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  STRENGTH
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  DOSAGE FORM
                </th>
              </tr>
            </thead>
            <tbody>
              {currentMedicines.map((medicine) => (
                <tr
                  key={medicine.id}
                  className="border-b border-gray-100 last:border-b-0"
                >
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {medicine.id || "—"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {medicine.name || "—"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {medicine.generic_name}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {medicine.brand_name || "—"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {medicine.strength || "—"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {medicine.dosage_form || "—"}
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

          {filteredMedicines.length === 0 && (
            <p className="px-4 py-6 text-center text-sm text-gray-500">
              No patients found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
export default MedicalCatalogue;
