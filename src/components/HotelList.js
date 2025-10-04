import React from "react";
import "./HotelList.css";

export default function HotelList({ hotelList }) {
  return (
    <div className="hotel-list-container">
      {hotelList.map((hotel, index) => (
        <div key={index} className="hotel-card">
          <h3 className="hotel-name">{hotel.name}</h3>
          <p className="hotel-location">{hotel.location}</p>
          <p className="hotel-description">{hotel.description}</p>
          <p className="hotel-rating">⭐ Rating: {hotel.rating}</p>
        </div>
      ))}
    </div>
  );
}
