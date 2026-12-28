import axios from "axios";
import { useEffect, useState } from "react";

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
      <div className="overflow-x-auto rounded-lg bg-white">
        <table className="w-full border-collapse text-left">
          <thead className="border-b border-gray-200 bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                User ID
              </th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                Full name
              </th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                Email
              </th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                Role
              </th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                Phone number
              </th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                Address
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              const role = user.role;
              const roleColors: Record<string, string> = {
                admin: "text-[#126B82] bg-[#E7F3F5]",
                staff: "text-[#9A5B36] bg-[#FFF0E7]",
                doctor: "text-[#207A63] bg-[#E1F3ED]",
                patient: "text-[#635494] bg-[#E8F2F8]",
              };

              const roleColor = roleColors[role] || "text-gray-700 bg-gray-100";

              return (
                <tr
                  key={user.id}
                  className="border-b border-gray-100 last:border-b-0"
                >
                  <td className="px-4 py-3 text-sm text-gray-700">{user.id}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {user.full_name || "No name"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {user.email}
                  </td>
                  <td className={`text-sm font-semibold`}>
                    <p className={`${roleColor} rounded-2xl p-1 text-center`}>
                      {user.role.toUpperCase()}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {user.phone_number || "—"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {user.address || "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {users.length === 0 && (
          <p className="px-4 py-6 text-center text-sm text-gray-500">
            No users found.
          </p>
        )}
      </div>
    </div>
  );
}
export default UserManagement;
