import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";

import image1 from "./assets/image1.jpeg"; // Background image

// Components
import Login from "./components/Login";
import Home from "./components/Home";
import AdminPage from "./pages/admin";

import VillasPage from "./components/VillasPage";

function App() {
  const [hotelList, setHotelList] = useState([
    { name: "Sun Siyam Olhuveli", location: "Maldives", rating: 4.2, description: "Experience the ultimate beach getaway" },
    { name: "Furaveri Island Resort", location: "Maldives", rating: 4.5, description: "A Little Wild, A Lot of Style" },
    { name: "Sheraton Maldives", location: "Maldives", rating: 4.5, description: "A Tropical Paradise Awaits You" },
    { name: "Chuz Villa", location: "Maldives", rating: 4.0, description: "Your Private Island Escape" },
    { name: "Blue Ocean Resort", location: "Thailand", rating: 4.9, description: "A Slice of Paradise in Thailand" },
  ]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/hotels")
      .then(res => setHotelList(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div
      style={{
        backgroundImage: `url(${image1})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        width: "100%",
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/villas" element={<VillasPage hotelList={hotelList} />} />
          <Route path="/admin" element={<AdminPage />} />
          
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
