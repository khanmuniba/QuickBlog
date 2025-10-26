import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const PublicLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* 🌸 Top Navbar (visible on all public pages) */}
      <Navbar />

      {/* 🌼 Page content (Home or Blog will show here) */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* 🌺 Footer (visible on all public pages) */}
      <Footer />
    </div>
  );
};

export default PublicLayout;
