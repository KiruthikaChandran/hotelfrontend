// src/HomeLayout.jsx
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";

export default function HomeLayout({ totalAmount, roomCount, resetData }) {
  return (
    <>
      <main
        className="d-flex mx-3 w-100"
        style={{ minHeight: "calc(100vh - 120px)" }}
      >
        {/* Content Section Only (No Sidebar) */}
        <div className="flex-grow-1 w-100">
          <Outlet />
        </div>
      </main>

      <Footer totalAmount={totalAmount} resetData={resetData} />
    </>
  );
}
