import { useEffect, useState } from "react";
import OutletHeading from "./OutletHeading";
import axios from "axios";

type Doctors = {
  id: number;
  full_name: string;
  specialization: string;
};

type DoctorSchedule = {
  id: number;
  day_of_week: number;
  start_time: string;
  end_time: string;
};

function DoctorSchedule() {
  const [doctors, setDoctors] = useState<Doctors[]>([]);
  const [doctorSchedules, setDoctorSchedules] = useState<DoctorSchedule[]>([]);

  const [selectedDoctorId, setSelectedDoctorId] = useState("");

  const [loadingDoctors, setLoadingDoctors] = useState(false);
  const [loadingSchedule, setLoadingSchedule] = useState(false);

  // Fetch all doctors
  useEffect(() => {
    async function getDoctors() {
      setLoadingDoctors(true);

      try {
        const response = await axios.get("/api/v1/doctors", {
          withCredentials: true,
        });

        setDoctors(response.data.doctors);
      } catch (err) {
        console.log(err);
      } finally {
        setLoadingDoctors(false);
      }
    }

    getDoctors();
  }, []);

  // Fetch selected doctor's schedule
  useEffect(() => {
    async function getDoctorSchedule() {
      if (!selectedDoctorId) {
        setDoctorSchedules([]);
        return;
      }

      setLoadingSchedule(true);

      try {
        const response = await axios.get(
          `/api/v1/doctors/${selectedDoctorId}/schedules`,
          {
            withCredentials: true,
          },
        );

        console.log(response.data);

        setDoctorSchedules(response.data.schedules);
      } catch (err) {
        console.log(err);
        setDoctorSchedules([]);
      } finally {
        setLoadingSchedule(false);
      }
    }

    getDoctorSchedule();
  }, [selectedDoctorId]);

  // Days of the week
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  const groupedSchedules = doctorSchedules.reduce(
    (acc, schedule) => {
      const day = schedule.day_of_week;

      if (!acc[day]) {
        acc[day] = [];
      }

      acc[day].push(schedule);

      return acc;
    },
    {} as Record<number, DoctorSchedule[]>,
  );

  return (
    <div className="bg-[#E7EDEF] p-6 flex flex-col gap-6">
      <OutletHeading
        heading="Doctor schedules"
        subHeading="DOCTOR AVAILABILITY"
        desc="Manage weekly working hours and availability."
        btnText="Add schedule"
        navigateTo="/"
      />

      <div className="overflow-x-auto rounded-lg bg-white p-6">
        {/* Doctor selection */}
        <div className="flex justify-between items-center gap-2">
          <div className="flex gap-4 items-center">
            <p>Selected doctor</p>

            <select
              className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#126B82]"
              value={selectedDoctorId}
              onChange={(e) => setSelectedDoctorId(e.target.value)}
              disabled={loadingDoctors}
            >
              <option value="">
                {loadingDoctors ? "Loading doctors..." : "Select a doctor"}
              </option>

              {doctors.map((doctor) => (
                <option value={doctor.id} key={doctor.id}>
                  {doctor.full_name} ({doctor.specialization})
                </option>
              ))}
            </select>
          </div>

          <div>
            <p>Weekly recurring schedule</p>
          </div>
        </div>

        {/* Schedule data */}
        <div className="mt-6">
          {!selectedDoctorId ? (
            <p>Please select a doctor to view their schedule.</p>
          ) : loadingSchedule ? (
            <p>Loading schedule...</p>
          ) : doctorSchedules.length === 0 ? (
            <p>No schedule available for this doctor.</p>
          ) : (
            <div className="mt-6 grid grid-cols-7 gap-3">
              {days.map((day, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-gray-200 overflow-hidden"
                >
                  {/* Day heading */}
                  <div className="bg-[#E7EDEF] p-3 text-center">
                    <p className="font-semibold text-gray-700">{day}</p>
                  </div>

                  {/* Schedule for that day */}
                  <div className="p-2 flex flex-col gap-2">
                    {groupedSchedules[index]?.length ? (
                      groupedSchedules[index].map((schedule) => (
                        <div
                          key={schedule.id}
                          className="rounded-md bg-[#E7EDEF] p-2 text-center"
                        >
                          <p className="text-sm font-medium">
                            {schedule.start_time.slice(11, 16)}
                          </p>

                          <p className="text-xs text-gray-500">to</p>

                          <p className="text-sm font-medium">
                            {schedule.end_time.slice(11, 16)}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-gray-400 text-center">Off</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DoctorSchedule;
