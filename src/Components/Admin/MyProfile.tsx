import { useEffect, useState } from "react";
import OutletHeading from "./OutletHeading";
import axios from "axios";
import {
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  ShieldCheck,
  UserRound,
  LockKeyhole,
} from "lucide-react";

type UserInfo = {
  id: number;
  full_name: string | null;
  email: string;
  role: string;
  phone_number: string | null;
  address: string | null;
  created_at: string;
  updated_at: string;
};

function MyProfile() {
  const [infos, setInfos] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getInfo() {
      setLoading(true);

      try {
        const response = await axios.get("/api/v1/me", {
          withCredentials: true,
        });

        setInfos(response.data.user);
      } catch (err) {
        console.log(err);
        setError("Unable to load profile information.");
      } finally {
        setLoading(false);
      }
    }

    getInfo();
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

  const memberSince = infos?.created_at
    ? new Date(infos.created_at).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "Not available";

  if (loading) {
    return (
      <div className="bg-[#E7EDEF] min-h-full p-6">
        <p className="text-gray-500">Loading profile...</p>
      </div>
    );
  }

  if (error || !infos) {
    return (
      <div className="bg-[#E7EDEF] min-h-full p-6 flex flex-col gap-6">
        <OutletHeading
          heading="My profile"
          subHeading="ACCOUNT"
          desc="View and manage your personal information."
        />
        <div className="rounded-xl bg-white p-6 text-red-500">
          {error || "Profile information not found."}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#E7EDEF]  p-6 flex flex-col gap-6">
      <OutletHeading
        heading="My profile"
        subHeading="ACCOUNT"
        desc="View and manage your personal details and account security."
      />

      {/* Profile Header */}
      <div className="bg-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-5">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#E7F3F5] text-2xl font-bold text-[#126B82]">
          {initials}
        </div>

        <div className="flex flex-col gap-2 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-bold text-gray-800">
              {infos.full_name || "User"}
            </h2>

            <span className="rounded-full bg-[#E7F3F5] px-3 py-1 text-xs font-semibold capitalize text-[#126B82]">
              {infos.role}
            </span>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              {infos.email}
            </p>

            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              {infos.phone_number || "Not provided"}
            </p>

            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {infos.address || "Not provided"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 rounded-lg px-4 py-2">
          <ShieldCheck className="h-4 w-4" />
          Active account
        </div>
      </div>

      {/* Profile Information */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-2xl p-6 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-[#E7F3F5] p-2">
              <UserRound className="h-5 w-5 text-[#126B82]" />
            </div>

            <div>
              <h3 className="font-bold text-gray-800">Personal information</h3>
              <p className="text-sm text-gray-500">
                Your personal and contact details.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-gray-500">Full name</p>
              <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700">
                {infos.full_name || "Not provided"}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-gray-500">Email address</p>
              <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700">
                {infos.email}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-gray-500">Phone number</p>
              <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700">
                {infos.phone_number || "Not provided"}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-gray-500">Address</p>
              <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700">
                {infos.address || "Not provided"}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-gray-500">Role</p>
              <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm capitalize text-gray-700">
                {infos.role}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-gray-500">Member since</p>
              <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-gray-400" />
                {memberSince}
              </div>
            </div>
          </div>
        </div>

        {/* Account Security */}
        <div className="bg-white rounded-2xl p-6 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-[#E7F3F5] p-2">
              <LockKeyhole className="h-5 w-5 text-[#126B82]" />
            </div>

            <div>
              <h3 className="font-bold text-gray-800">Account security</h3>
              <p className="text-sm text-gray-500">Keep your account secure.</p>
            </div>
          </div>

          <div className="rounded-xl bg-[#E7F3F5] p-4 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-[#126B82]">
              <ShieldCheck className="h-5 w-5" />
              <p className="font-semibold text-sm">Account protected</p>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed">
              Your account is protected by your login credentials. Make sure you
              use a strong and unique password.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-700">Account email</p>
            <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600 break-all">
              {infos.email}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-gray-700">Account role</p>
            <div className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600 capitalize">
              {infos.role}
            </div>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            Contact your system administrator if you need assistance with your
            account credentials.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MyProfile;
