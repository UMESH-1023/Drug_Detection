import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="px-0"> 
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
