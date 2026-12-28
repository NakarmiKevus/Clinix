import axios from "axios";
import { useEffect, useState } from "react";
import SearchBar from "../SearchBar";
import Pagination from "../Pagination";

type Users = {
  id: number;
  email: string;
  role: string;
  full_name: string | null;
  phone_number: string | null;
  address: string | null;
  created_at: string;
  updated_at: string;
};

function UserManagement() {
  const [users, setUsers] = useState<Users[]>([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const userPerPage = 5;

  useEffect(() => {
    async function getUsers() {
      setLoading(true);

      try {
        const response = await axios.get("/api/v1/users", {
          withCredentials: true,
        });
        setUsers(response.data.users);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
    getUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const matchedSearch =
      user.full_name?.toLowerCase().includes(search.toLowerCase()) ||
      user.email?.toLowerCase().includes(search.toLowerCase()) ||
      user.role?.toLowerCase().includes(search.toLowerCase()) ||
      user.phone_number?.toLowerCase().includes(search.toLowerCase());

    const matchedRole = role === "" || user.role === role;

    return matchedSearch && matchedRole;
  });

  const totalPages = Math.ceil(filteredUsers.length / userPerPage);
  const startIndex = (currentPage - 1) * userPerPage;

  const currentUsers = filteredUsers.slice(
    startIndex,
    startIndex + userPerPage,
  );

  if (loading) {
    return <p>Loading</p>;
  }
  return (
    <div className="bg-[#E7EDEF] p-6 flex flex-col gap-6">
      <div className="flex flex-col gap-1">
        <p className="font-manrope text-xs sm:text-sm font-semibold tracking-[0.2em] text-gray-500">
          CLINIX WORKSPACE
        </p>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl leading-tight font-manrope font-extrabold">
          User management
        </h1>
        <p className="mt-2 text-gray-500">
          Create and manage access to the Clinix workspace.
        </p>
      </div>
      {/* {user table} */}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {/* Table heading */}
        {/* <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <div>
            <h2 className="font-semibold text-gray-800">All users</h2>
            <p className="mt-1 text-sm text-gray-500">
              {filteredUsers.length} users found
            </p>
          </div>
        </div> */}

        {/* Search and filter */}
        <div className="flex flex-col gap-3 border-b border-gray-200 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar
            search={search}
            setSearch={setSearch}
            placeholder="Search users..."
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#126B82] m-4"
          >
            <option value="">All roles</option>
            <option value="admin">Admin</option>
            <option value="staff">Staff</option>
            <option value="doctor">Doctor</option>
            <option value="patient">Patient</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  User ID
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Full name
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Email
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Role
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Phone number
                </th>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Address
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {currentUsers.map((user) => {
                const roleColors: Record<string, string> = {
                  admin: "bg-[#E7F3F5] text-[#126B82]",
                  staff: "bg-[#FFF0E7] text-[#9A5B36]",
                  doctor: "bg-[#E1F3ED] text-[#207A63]",
                  patient: "bg-[#E8F2F8] text-[#635494]",
                };

                const roleColor =
                  roleColors[user.role] || "bg-gray-100 text-gray-700";

                return (
                  <tr
                    key={user.id}
                    className="transition-colors hover:bg-gray-50"
                  >
                    <td className="px-5 py-4 text-sm font-medium text-gray-600">
                      #{user.id}
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                      {user.full_name || "No name"}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {user.email}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`${roleColor} inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize`}
                      >
                        {user.role}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {user.phone_number || "—"}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {user.address || "—"}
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

          {filteredUsers.length === 0 && (
            <div className="flex flex-col items-center justify-center px-5 py-12">
              <p className="font-semibold text-gray-700">No users found</p>
              <p className="mt-1 text-sm text-gray-500">
                Try changing your search or role filter.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export default UserManagement;
