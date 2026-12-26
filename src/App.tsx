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
import AdminDashboard from "./Pages/AdminDashboard";
import DoctorDashboard from "./Pages/DoctorDashboard";
import StaffDashboard from "./Pages/StaffDashboard";
import PatientDashboard from "./Pages/PatientDashboard";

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
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/doctordashboard" element={<DoctorDashboard />} />
        <Route path="/staffdashboard" element={<StaffDashboard />} />
        <Route path="/patientdashboard" element={<PatientDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
