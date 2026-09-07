import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import UPLocationInput from "../components/UPLocationInput";
import {
  FaCalendar, FaUser, FaWheelchair, FaMedkit, FaLanguage,
  FaUtensils, FaMapMarkerAlt, FaClock
} from "react-icons/fa";
import "./Booking.css";

function Booking() {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [formData, setFormData] = useState({
    destination: "",
    days: 1,
    date: "",
    persons: 1,
    medicalNeeds: "none",
    guideLanguage: "hindi",
    foodPreference: "veg",
    pickupLocation: "",
    pickupCoordinates: null,
  });
  const [totalPrice, setTotalPrice] = useState(0);
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("");

  // Fetch destinations
  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/destinations");
        setDestinations(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchDestinations();
  }, []);

  // Update selected destination
  useEffect(() => {
    const dest = destinations.find(d => d.name === formData.destination);
    setSelectedDestination(dest);
  }, [formData.destination, destinations]);

  // Recalculate price when relevant fields change
  useEffect(() => {
    if (selectedDestination) calculatePrice();
  }, [selectedDestination, formData.days, formData.persons, formData.pickupLocation]);

  // Surcharge map
  const getSurchargeForCity = (cityName) => {
    const map = {
      "Lucknow": 0, "Agra": 100, "Varanasi": 150, "Kanpur": 80,
      "Prayagraj": 120, "Ghaziabad": 180, "Noida": 200, "Mathura": 90,
      "Ayodhya": 110, "Jhansi": 130, "Allahabad": 120, "Meerut": 140,
      "Bareilly": 100, "Aligarh": 90, "Moradabad": 100, "Saharanpur": 120,
      "Gorakhpur": 110, "Firozabad": 80, "Delhi": 300, "Other": 200
    };
    return map[cityName] || 200;
  };

  const extractCityFromString = (address) => {
    if (!address) return "Other";
    const parts = address.split(",");
    return parts[0]?.trim() || "Other";
  };

  // ✅ Simple price calculation: pricePerDay × days × persons + surcharge
  const calculatePrice = () => {
    if (!selectedDestination) return;
    const pricePerDay = selectedDestination.price || 600;
    const days = formData.days;
    const persons = formData.persons;

    let total = pricePerDay * days * persons;

    let surcharge = 0;
    if (formData.pickupLocation) {
      const city = extractCityFromString(formData.pickupLocation);
      surcharge = getSurchargeForCity(city);
    }
    setTotalPrice(total + surcharge);
  };

  const handleLocationSelect = (location) => {
    if (location && location.display_name) {
      setFormData(prev => ({
        ...prev,
        pickupLocation: location.display_name,
        pickupCoordinates: { lat: location.lat, lon: location.lon }
      }));
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    const token = localStorage.getItem("token");
    if (!token) {
      setMsgType("error");
      setMsg("Please login first!");
      setTimeout(() => navigate("/login"), 2000);
      return;
    }
    try {
      await axios.post("http://localhost:5000/api/bookings/create", formData, {
        headers: { Authorization: token }
      });
      setMsgType("success");
      setMsg("🎉 Booking successful! Redirecting...");
      setTimeout(() => navigate("/dashboard"), 2000);
    } catch (err) {
      setMsgType("error");
      setMsg(err.response?.data?.message || "Booking failed. Try again.");
    }
  };

  return (
    <div className="booking-page">
      <div className="container">
        <h1 className="page-title">Book Your Comfortable Yatra</h1>
        <div className="booking-container">
          <form onSubmit={handleSubmit} className="booking-form">

            {/* Destination */}
            <div className="form-group">
              <label><FaMapMarkerAlt /> Select Destination</label>
              <select name="destination" value={formData.destination} onChange={handleChange} required>
                <option value="">Choose a destination</option>
                {destinations.map(dest => (
                  <option key={dest._id} value={dest.name}>
                    {dest.name} – ₹{dest.price || 600}/day
                  </option>
                ))}
              </select>
            </div>

            {/* Number of Days */}
            <div className="form-group">
              <label><FaClock /> Number of Days</label>
              <select name="days" value={formData.days} onChange={handleChange} required>
                {[1, 2, 3, 4, 5, 6, 7].map(day => (
                  <option key={day} value={day}>{day} Day{day > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>

            {/* Travel Date & Persons */}
            <div className="form-row">
              <div className="form-group">
                <label><FaCalendar /> Travel Date</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} min={new Date().toISOString().split('T')[0]} required />
              </div>
              <div className="form-group">
                <label><FaUser /> Number of Persons</label>
                <input type="number" name="persons" min="1" max="10" value={formData.persons} onChange={handleChange} required />
              </div>
            </div>

            {/* Medical Needs */}
            <div className="form-group">
              <label><FaMedkit /> Medical / Mobility Needs</label>
              <select name="medicalNeeds" value={formData.medicalNeeds} onChange={handleChange}>
                <option value="none">No special assistance</option>
                <option value="mobility">Walking assistance needed</option>
                <option value="wheelchair">Wheelchair required</option>
                <option value="medical">Oxygen/Medical support</option>
              </select>
            </div>
            {formData.medicalNeeds !== "none" && (
              <div className="care-highlight">✨ Aaram Care Plan: Personal assistant and medical kit provided</div>
            )}

            {/* Guide Language & Food */}
            <div className="form-row">
              <div className="form-group">
                <label><FaLanguage /> Guide Language</label>
                <select name="guideLanguage" value={formData.guideLanguage} onChange={handleChange}>
                  <option value="hindi">Hindi</option>
                  <option value="english">English</option>
                  <option value="both">Both Hindi & English</option>
                </select>
              </div>
              <div className="form-group">
                <label><FaUtensils /> Food Preference</label>
                <select name="foodPreference" value={formData.foodPreference} onChange={handleChange}>
                  <option value="veg">Vegetarian</option>
                  <option value="nonveg">Non-Vegetarian</option>
                  <option value="jain">Jain</option>
                </select>
              </div>
            </div>

            {/* UP‑only Pickup Location */}
            <div className="form-group">
              <label><FaMapMarkerAlt /> Pickup Location (Uttar Pradesh only)</label>
              <UPLocationInput
                placeholder="e.g., Lucknow, Gomti Nagar, Hazratganj..."
                onLocationSelect={handleLocationSelect}
                className="location-input"
              />
              {formData.pickupLocation && (
                <p className="location-help">📍 Selected: {formData.pickupLocation}</p>
              )}
            </div>

            {/* Price Summary */}
            <div className="price-summary">
              <h3>Total Price: ₹{totalPrice}</h3>
              <div className="price-breakdown">
                {selectedDestination && (
                  <>
                    <p><span>Base price per day:</span> <span>₹{selectedDestination.price || 600}</span></p>
                    <p><span>Days:</span> <span>{formData.days}</span></p>
                    <p><span>Persons:</span> <span>{formData.persons}</span></p>
                    <p><span>Pickup surcharge:</span> <span>
                      ₹{formData.pickupLocation ? getSurchargeForCity(extractCityFromString(formData.pickupLocation)) : 0}
                    </span></p>
                    <hr />
                    <p className="total-calculation">= ₹{totalPrice}</p>
                  </>
                )}
              </div>
              <p className="inclusive-text">Including all taxes, guide charges, and senior care facilities</p>
            </div>

            <button type="submit" className="btn-primary book-submit">Confirm Booking</button>
            {msg && <div className={`booking-msg ${msgType}`}>{msg}</div>}
          </form>
        </div>
      </div>
    </div>
  );
}

export default Booking;