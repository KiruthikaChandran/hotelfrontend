import React from "react";
import "./hotel.css";

export default function Hotel({ hotel }) {
  return (
    <div className="hotel-card">
      <div className="hotel-info">
        <h3 className="hotel-name">{hotel.name}</h3>
        <p className="hotel-location">{hotel.location}</p>
        <p className="hotel-description">{hotel.description}</p>
        <p className="hotel-rating">⭐ Rating: {hotel.rating}</p>
      </div>
    </div>
  );
}
