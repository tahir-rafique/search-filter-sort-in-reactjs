import { Outlet } from "react-router-dom";
import { Footer } from "../UI/Footer";
import { Navbar } from "../UI/Navbar";

export const AppLayout = () => {
  return (
    <section className="container" aria-label="app-layout">
      <Navbar />
      <Outlet />
      <Footer />
    </section>
  );
};
