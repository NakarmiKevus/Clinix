import {
  BriefcaseMedical,
  CalendarDays,
  CirclePlus,
  CircleUserRound,
  Clock,
  Heart,
  HousePlusCenter,
  ListXCorner,
  PanelsTopLeft,
  Settings,
  UserGroup,
  UserRoundCog,
  UserRoundPlus,
} from "lucide-react";

export const AdminNavigation = [
  {
    logo: <PanelsTopLeft className="h-4 w-4" />,
    label: "Overview",
    path: "/admindashboard",
  },
  {
    logo: <UserRoundCog className="h-4 w-4" />,
    label: "User management",
    path: "/admindashboard/users",
  },
  {
    logo: <Heart className="h-4 w-4" />,
    label: "Patients",
    path: "/admindashboard/patients",
  },
  {
    logo: <HousePlusCenter className="h-4 w-4" />,
    label: "Doctors",
    path: "/admindashboard/doctors",
  },
  {
    logo: <UserGroup className="h-4 w-4" />,
    label: "Staff",
    path: "/admindashboard/staff",
  },
  {
    logo: <CalendarDays className="h-4 w-4" />,
    label: "Doctor schedules",
    path: "/admindashboard/doctor-schedules",
  },
  {
    logo: <Clock className="h-4 w-4" />,
    label: "Appointments",
    path: "/admindashboard/appointments",
  },
  {
    logo: <BriefcaseMedical className="h-4 w-4" />,
    label: "Medicine catalogue",
    path: "/admindashboard/medicine-catalogue",
  },
  {
    logo: <CircleUserRound className="h-4 w-4" />,
    label: "My profile",
    path: "/admindashboard/profile",
  },
  {
    logo: <Settings className="h-4 w-4" />,
    label: "Settings",
    path: "/admindashboard/settings",
  },
];

export const DoctorNavigation = [
  {
    logo: <PanelsTopLeft className="h-4 w-4" />,
    label: "Overview",
    path: "/doctordashboard",
  },
  {
    logo: <CalendarDays className="h-4 w-4" />,
    label: "My appointment",
    path: "/doctordashboard/appointments",
  },
  {
    logo: <Heart className="h-4 w-4" />,
    label: "Patients records",
    path: "/doctordashboard/patients",
  },
  {
    logo: <HousePlusCenter className="h-4 w-4" />,
    label: "Prescriptions",
    path: "/doctordashboard/prescriptions",
  },
  {
    logo: <BriefcaseMedical className="h-4 w-4" />,
    label: "Medicine catalogue",
    path: "/doctordashboard/medicine-catalogue",
  },
  {
    logo: <CircleUserRound className="h-4 w-4" />,
    label: "My profile",
    path: "/doctordashboard/profile",
  },
];

export const StaffNavigation = [
  {
    logo: <PanelsTopLeft className="h-4 w-4" />,
    label: "Overview",
    path: "/staffdashboard",
  },
  {
    logo: <Heart className="h-4 w-4" />,
    label: "Patients",
    path: "/staffdashboard/patients",
  },
  {
    logo: <UserRoundPlus className="h-4 w-4" />,
    label: "Register walk-in",
    path: "/staffdashboard/register-walkin",
  },
  {
    logo: <CalendarDays className="h-4 w-4" />,
    label: "Appointment",
    path: "/staffdashboard/appointments",
  },
  {
    logo: <ListXCorner className="h-4 w-4" />,
    label: "Today's queue",
    path: "/staffdashboard/queue",
  },
  {
    logo: <CalendarDays className="h-4 w-4" />,
    label: "Doctor schedules",
    path: "/staffdashboard/doctor-schedules",
  },
  {
    logo: <BriefcaseMedical className="h-4 w-4" />,
    label: "Medicine catalogue",
    path: "/staffdashboard/medicine-catalogue",
  },
  {
    logo: <CircleUserRound className="h-4 w-4" />,
    label: "My profile",
    path: "/staffdashboard/profile",
  },
];

export const PatientNavigation = [
  {
    logo: <PanelsTopLeft className="h-4 w-4" />,
    label: "Overview",
    path: "/patient/dashboard",
  },
  {
    logo: <CirclePlus className="h-4 w-4" />,
    label: "Book appointment",
    path: "/patient/dashboard/book-appointment",
  },
  {
    logo: <CalendarDays className="h-4 w-4" />,
    label: "My Appointment",
    path: "/patient/dashboard/appointments",
  },
  {
    logo: <HousePlusCenter className="h-4 w-4" />,
    label: "My prescriptions",
    path: "/patient/dashboard/prescriptions",
  },
  {
    logo: <CircleUserRound className="h-4 w-4" />,
    label: "My profile",
    path: "/patient/dashboard/profile",
  },
];
