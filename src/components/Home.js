import React from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "./NavBar";
import image1 from "../assets/image1.jpeg"; // background image

import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  const handleCheckAvailability = () => {
    navigate("/villas");
  };

  return (
    <div style={{
    backgroundImage: `url(${image1})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
}}>
      <header>
        <NavBar />
      </header>

      <main className="hero-content">
        <h1>
          Let Us Be
          <br />
          Your Getaway
          <br />
          to Luxury Living
          <br />
          in Maldives
        </h1>
        <button className="cta-btn" onClick={handleCheckAvailability}>
          Check Availability →
        </button>
      </main>

      <marquee className="blink">
        Escape to Paradise, Where Luxury Meets Nature. Your Sanctuary of Relaxation Awaits.
      </marquee>
    </div>
  );
}
