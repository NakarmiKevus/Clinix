import { useLocation } from "react-router-dom";
import type { NavItem } from "../Types/Dashboard";
import { useEffect, useState } from "react";
import axios from "axios";

type DashboardHeadProps = {
  navigation: NavItem[];
};

type UserInfo = {
  id: number;
  full_name: string;
  email: string;
  role: string;
};

function DashboardHead({ navigation }: DashboardHeadProps) {
  const [infos, setInfos] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  const activeLink = navigation.find((item) => item.path === location.pathname);

  useEffect(() => {
    async function getMyInfo() {
      setLoading(true);

      try {
        const response = await axios.get("/api/v1/me", {
          withCredentials: true,
        });

        setInfos(response.data.user);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
    getMyInfo();
  }, []);

  const initials = infos?.full_name
    ? infos.full_name
        .split(" ")
        .filter(Boolean)
        .map((name) => name[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="flex justify-between px-6 py-3">
      <div className="flex items-center gap-2">
        <p className="text-sm text-gray-500">Workspace</p>
        <p>/</p>
        <p className="text-sm font-semibold">{activeLink?.label}</p>
      </div>
      <div>
        {infos && (
          <div className="flex justify-between items-center gap-4 ">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E7F3F5] text-center text-lg font-semibold text-teal-800 shadow-sm">
              {initials}
            </div>

            <div>
              <p className="text-sm font-semibold">{infos.email}</p>
              <p className="text-sm text-gray-500">{infos.role}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export default DashboardHead;
