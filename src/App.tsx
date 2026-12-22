import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./Components/NavBar";
import Landing from "./Pages/Landing";
import Footer from "./Components/Footer";
import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import Signup from "./Pages/SignUp";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <NavBar />
              <Landing />
              <Footer />
            </>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Dashboard Layout */}
        {/* <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<MonthlyBudget />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="budgetPlanner" element={<BudgetPlanner />} />
          <Route path="cashflow" element={<Cashflow />} />
          <Route path="bills" element={<Bills />} />
        </Route> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
