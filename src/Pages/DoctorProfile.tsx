import axios from "axios";
import { Certificate, CircleCheck, MoveRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Button from "../Components/Button";

type Doctor = {
  id: number;
  full_name: string;
  email: string;
  specialization: string;
  experience_years: number;
  license_number: string;
  qualification: string;
};

type Schedule = {
  day_of_week: number;
  start_time: string;
  end_time: string;
};

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function DoctorProfile() {
  const { id } = useParams();

  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [schedule, setSchedule] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getDoctorInfo() {
      setLoading(true);

      try {
        const [doctorResponse, scheduleResponse] = await Promise.allSettled([
          axios.get(`/api/v1/doctors/${id}`, {
            withCredentials: true,
          }),

          axios.get(`/api/v1/doctors/${id}/schedules`, {
            withCredentials: true,
          }),
        ]);

        if (doctorResponse.status === "fulfilled") {
          setDoctor(doctorResponse.value.data.doctor);
        } else {
          console.log("Doctor API error:", doctorResponse.reason);
          setDoctor(null);
        }

        if (scheduleResponse.status === "fulfilled") {
          setSchedule(scheduleResponse.value.data.schedules || []);
        } else {
          console.log("Schedule API error:", scheduleResponse.reason);
          setSchedule([]);
        }
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      getDoctorInfo();
    }
  }, [id]);

  if (loading) {
    return <p className="text-gray-500">Loading doctor...</p>;
  }

  if (!doctor) {
    return <p className="text-gray-500">Doctor not found.</p>;
  }

  const initials = doctor.full_name
    .split(" ")
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <section className="w-full">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col gap-8 justify-between">
          {/* Back */}
          <div>
            <Link to="/doctors" className="text-sm text-gray-500">
              Back to doctors
            </Link>
          </div>

          {/* Doctor Information */}
          <div className="flex gap-12 justify-start">
            <div className="flex h-60 w-60 shrink-0 items-center justify-center rounded-2xl bg-[#E6F3F2]">
              <div className="flex h-32 w-32 items-center justify-center rounded-full bg-white text-3xl font-semibold text-teal-800 shadow-sm">
                {initials}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <p className="font-manrope text-xs font-semibold uppercase tracking-[0.15em] text-teal-700">
                {doctor.specialization}
              </p>

              <h1 className="flex flex-col text-4xl sm:text-5xl lg:text-6xl leading-tight font-manrope font-extrabold">
                {doctor.full_name}
              </h1>

              <div className="flex flex-wrap gap-2">
                <p className="font-manrope text-xs sm:text-sm font-semibold tracking-[0.2em] text-gray-500">
                  {doctor.qualification}
                </p>

                <p className="font-manrope text-xs sm:text-sm font-semibold tracking-[0.2em] text-gray-500">
                  · {doctor.experience_years} years of experience
                </p>

                <p className="font-manrope text-xs sm:text-sm font-semibold tracking-[0.2em] text-gray-500">
                  · Patient-focused care
                </p>
              </div>

              <div className="flex flex-wrap gap-8">
                <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#207A63] flex gap-2 items-center">
                  <Certificate className="h-4 w-4" />
                  {doctor.license_number}
                </p>

                <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#207A63] flex gap-2 items-center">
                  <CircleCheck className="h-4 w-4" />
                  Accepting appointments
                </p>
              </div>

              <Link to="/">
                <Button className="flex items-center gap-2">
                  Book appointment
                  <MoveRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Additional Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* About */}
            <div className="overflow-hidden rounded-xl border border-gray-200 p-5">
              <h2 className="font-manrope text-xl font-semibold text-gray-900 sm:text-2xl">
                About the doctor
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Committed to providing thoughtful, patient-focused care and
                helping patients make confident healthcare decisions.
              </p>
            </div>

            {/* Credentials */}
            <div className="overflow-hidden rounded-xl border border-gray-200 p-5">
              <h2 className="font-manrope text-xl font-semibold text-gray-900 sm:text-2xl">
                Credentials & contact
              </h2>

              <h4 className="mt-1 font-manrope text-base font-semibold text-gray-900">
                Qualification
              </h4>
              <p className="mt-2 text-xs text-gray-500">
                {doctor.qualification}
              </p>

              <h4 className="mt-1 font-manrope text-base font-semibold text-gray-900">
                License number
              </h4>
              <p className="mt-1 text-xs text-gray-500">
                {doctor.license_number}
              </p>

              <h4 className="mt-2 font-manrope text-base font-semibold text-gray-900">
                Email
              </h4>
              <p className="mt-2 text-xs text-gray-500">{doctor.email}</p>
            </div>

            {/* Availability */}
            <div className="overflow-hidden rounded-xl border border-gray-200 p-5">
              <h2 className="font-manrope text-xl font-semibold text-gray-900 sm:text-2xl">
                Availability
              </h2>

              {schedule.length === 0 ? (
                <p className="mt-2 text-sm text-gray-600">
                  No schedules available.
                </p>
              ) : (
                <div className="mt-4 flex flex-col gap-4">
                  <div>
                    <h4 className="font-manrope text-base font-semibold text-gray-900">
                      Working days
                    </h4>

                    <p className="mt-1 text-sm text-gray-600">
                      {[
                        ...new Set(
                          schedule.map((item) => days[item.day_of_week]),
                        ),
                      ].join(", ")}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-manrope text-base font-semibold text-gray-900">
                      Working hours
                    </h4>

                    <p className="mt-1 text-sm text-gray-600">
                      {schedule
                        .map(
                          (item) =>
                            `${item.start_time.slice(11, 16)} – ${item.end_time.slice(11, 16)}`,
                        )
                        .join(", ")}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DoctorProfile;
