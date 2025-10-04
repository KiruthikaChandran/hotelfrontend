import React from "react";
import NavBar from "./NavBar";
import HotelList from "./HotelList";
import "./VillasPage.css"; // 👈 New CSS file for background & layout

export default function VillasPage({ hotelList }) {
  return (
    <div className="villas-container">
      <header>
        <NavBar />
      </header>

      {/* Tagline */}
      <div className="tagline">
        <h1>Endless Blue, Exclusively for You</h1>
      </div>

      {/* Hotel list section */}
      <main className="hotel-list-section">
        <div className="hotel-list-wrapper">
          <HotelList hotelList={hotelList} />
        </div>
      </main>

      {/* Footer */}
      <footer className="villas-footer">
        <p>
          LATEST: Pickyourtrail won India's Best International Holiday Brand! <span>🖤</span>
        </p>
      </footer>
    </div>
  );
}
