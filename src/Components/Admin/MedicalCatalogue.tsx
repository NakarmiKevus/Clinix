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
              {currentMedicines.map((medicine) => {
                const dosageFormColors: Record<string, string> = {
                  tablet: "bg-[#E7F3F5] text-[#126B82]",
                  capsule: "bg-[#FFF0E7] text-[#9A5B36]",
                  syrup: "bg-[#E1F3ED] text-[#207A63]",
                  injection: "bg-[#F0EAF8] text-[#7651A6]",
                  cream: "bg-[#FCE8EF] text-[#AD496B]",
                  gel: "bg-[#E8EEFF] text-[#4D62A6]",
                  spray: "bg-[#E6F4FA] text-[#287B9B]",
                  suspension: "bg-[#FFF5DD] text-[#946B19]",
                  solution: "bg-[#E9F1F9] text-[#426A91]",
                  drops: "bg-[#E5F5F2] text-[#267B70]",
                  ointment: "bg-[#F5EBE2] text-[#916044]",
                  lotion: "bg-[#F1EDFA] text-[#7054A5]",
                  powder: "bg-[#F2F2F2] text-[#626262]",
                  sachet: "bg-[#FDF0E3] text-[#A56A32]",
                  inhaler: "bg-[#E8F0F8] text-[#416B96]",
                  suppository: "bg-[#FCECEF] text-[#A64F64]",
                  pessary: "bg-[#F4EAF5] text-[#88558D]",
                  mouthwash: "bg-[#E5F3E9] text-[#397A50]",
                  patch: "bg-[#F0F0F0] text-[#626262]",
                };

                const medicineColor =
                  dosageFormColors[medicine.dosage_form] ||
                  "bg-gray-100 text-gray-700";

                return (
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
                    <td className="px-5 py-4">
                      <span
                        className={`${medicineColor} inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize `}
                      >
                        {medicine.dosage_form || "—"}
                      </span>
                    </td>
                  </tr>
                );
              })}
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
