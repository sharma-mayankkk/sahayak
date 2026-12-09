import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <div className="flex-1 animate-fade-in-up">
        <Outlet />
      </div>

      <Footer />
    </div>
  );
}

export default MainLayout;