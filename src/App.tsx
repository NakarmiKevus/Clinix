import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import NavBar from "./Components/NavBar";
import Landing from "./Pages/Landing";
import Footer from "./Components/Footer";
import Login from "./Pages/Login";
// import Dashboard from "./Pages/Dashboard";
import Signup from "./Pages/SignUp";
import AboutUs from "./Pages/AboutUs";
import Contact from "./Pages/Contact";
import Doctors from "./Pages/Doctors";
import DoctorProfile from "./Pages/DoctorProfile";

import DashboardLayout from "./Components/DashboardLayout";
import { AdminNavigation } from "./AsideBarData";
import Overview from "./Components/Admin/Overview";
import AllPatients from "./Components/Admin/AllPatients";
import AllDoctors from "./Components/Admin/AllDoctors";
import DoctorSchedule from "./Components/Admin/DoctorSchedule";
import MedicalCatalogue from "./Components/Admin/MedicalCatalogue";
import MyProfile from "./Components/Admin/MyProfile";
import Settings from "./Components/Admin/Settings";
import UserManagement from "./Components/Admin/UserManagement";
import Staff from "./Components/Admin/Staff";
import Appointments from "./Components/Admin/Appointments";

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="shrink-0">
        <NavBar />
      </div>

      <main className="flex-1">
        <Outlet />
      </main>

      <div className="shrink-0">
        <Footer />
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:id" element={<DoctorProfile />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/admindashboard"
          element={
            <DashboardLayout
              navigation={AdminNavigation}
              title="Admin Dashboard"
            />
          }
        >
          <Route index element={<Overview />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="patients" element={<AllPatients />} />
          <Route path="doctors" element={<AllDoctors />} />
          <Route path="staff" element={<Staff />} />
          <Route path="doctor-schedules" element={<DoctorSchedule />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="medicine-catalogue" element={<MedicalCatalogue />} />
          <Route path="profile" element={<MyProfile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
