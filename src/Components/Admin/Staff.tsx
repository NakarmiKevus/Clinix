import axios from "axios";
import { useEffect, useState } from "react";
import SearchBar from "../SearchBar";
import Pagination from "../Pagination";

type Staffs = {
  id: number;
  full_name: string;
  email: string;
  phone_number: string;
  address: string;
  staff: {
    employee_id: string;
    designation: string;
    department: string;
    joining_date: string;
  };
};
function Staff() {
  const [staffs, setStaffs] = useState<Staffs[]>([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const userPerPage = 5;

  useEffect(() => {
    async function getStaff() {
      setLoading(true);

      try {
        const response = await axios.get("/api/v1/staff", {
          withCredentials: true,
        });
        setStaffs(response.data.staff);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    getStaff();
  }, []);

  const filteredStaffs = staffs.filter((staff) => {
    return (
      staff.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      staff.email?.toLowerCase().includes(search.toLowerCase()) ||
      staff.phone_number?.toLowerCase().includes(search.toLowerCase())
    );
  });

  const totalPages = Math.ceil(filteredStaffs.length / userPerPage);
  const startIndex = (currentPage - 1) * userPerPage;

  const currentStaffs = filteredStaffs.slice(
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
          Staff management
        </h1>
        <p className="mt-2 text-gray-500">
          Manage reception and operations staff.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="overflow-x-auto rounded-lg bg-white">
          <SearchBar
            search={search}
            setSearch={setSearch}
            placeholder="Search staffs..."
          />
          <table className="w-full border-collapse text-left">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  EMPLOYEE ID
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
                  Designation
                </th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                  DEPARTMENT
                </th>
              </tr>
            </thead>
            <tbody>
              {currentStaffs.map((staff) => (
                <tr
                  key={staff.id}
                  className="border-b border-gray-100 last:border-b-0"
                >
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {staff.staff?.employee_id || "—"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {staff.full_name}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {staff.email}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {staff.phone_number || "—"}
                  </td>

                  <td className="px-4 py-3 text-sm text-gray-700">
                    {staff.staff.designation || "—"}
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize bg-[#FFF0E7] text-[#9A5B36]">
                      {staff.staff.department || "-"}
                    </span>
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

          {filteredStaffs.length === 0 && (
            <p className="px-4 py-6 text-center text-sm text-gray-500">
              No patients found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
export default Staff;
