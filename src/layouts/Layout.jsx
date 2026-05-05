import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const Layout = () => {
  return (
    <div className="min-h-screen bg-[#f5f7fb] text-[#111827]">
      <NavBar />

      <main className="pb-20 pt-28 sm:pt-32">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;