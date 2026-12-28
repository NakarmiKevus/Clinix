// import { Outlet } from "react-router-dom";
// import AsideBar from "./AsideBar";
// import DashboardHead from "./DashboardHead";
// import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import type { NavItem } from "../Types/Dashboard";
import AsideBar from "./AsideBar";
import Footer from "./Footer";
import DashboardHead from "./DashboardHead";

type DashboardLayoutProps = {
  navigation: NavItem[];
};

function DashboardLayout({ navigation }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen">
      <AsideBar navigation={navigation} />

      <div className="flex flex-1 flex-col">
        <DashboardHead navigation={navigation} />

        <main className="flex-1 p-6">
          <Outlet />
        </main>

        <div>
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
