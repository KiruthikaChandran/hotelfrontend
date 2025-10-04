import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function AdminPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleAddHotel = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post("http://localhost:5000/api/hotels", {
        name,
        location,
        rating,
        phone,
        description,
      });

      console.log("Hotel added:", response.data);
      alert("Hotel added successfully");
      navigate("/home"); // Redirect to home or wherever appropriate
    } catch (err) {
      console.error("Error adding hotel:", err);
      setError("Failed to add hotel. Please try again.");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ backgroundColor: "#001f3f" }}
    >
      <div className="card p-4" style={{ maxWidth: "500px", width: "100%" }}>
        <h2 className="text-center">Add New Hotel</h2>
        <form onSubmit={handleAddHotel}>
          <div className="form-group mb-3">
            <label>Hotel Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Hotel Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group mb-3">
            <label>Location</label>
            <input
              type="text"
              className="form-control"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>
          <div className="form-group mb-3">
            <label>Rating</label>
            <input
              type="number"
              step="0.1"
              max="5"
              min="0"
              className="form-control"
              placeholder="Rating"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              required
            />
          </div>
          <div className="form-group mb-3">
            <label>Phone</label>
            <input
              type="text"
              className="form-control"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
          <div className="form-group mb-3">
            <label>Description</label>
            <textarea
              className="form-control"
              placeholder="Short description"
              rows="3"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            ></textarea>
          </div>
          {error && <p className="text-danger mt-2">{error}</p>}
          <button
            type="submit"
            className="btn btn-primary w-100"
            style={{ backgroundColor: "#001f3f" }}
          >
            Add Hotel
          </button>
        </form>
      </div>
    </div>
  );
}
