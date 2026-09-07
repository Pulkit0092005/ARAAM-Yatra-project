import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaSearch, FaWheelchair, FaMedkit, FaMapMarkerAlt, FaClock, FaRupeeSign } from "react-icons/fa";
import { ThreeDots } from "react-loader-spinner";
import "./Destinations.css";

function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [wheelchair, setWheelchair] = useState(false);
  const [medical, setMedical] = useState(false);

  // Fetch destinations when component mounts
  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      console.log("Fetching destinations from API...");
      const res = await axios.get("http://localhost:5000/api/destinations");
      console.log("API Response:", res.data);
      
      if (res.data && res.data.length > 0) {
        setDestinations(res.data);
        setFiltered(res.data);
      } else {
        console.log("No destinations received");
        setDestinations([]);
        setFiltered([]);
      }
      
      setLoading(false);
    } catch (err) {
      console.error("Error fetching destinations:", err);
      setLoading(false);
    }
  };

  // Apply filters
  useEffect(() => {
    let results = [...destinations];
    
    // Search filter (by name or city)
    if (search.trim() !== "") {
      results = results.filter(dest => 
        dest.name?.toLowerCase().includes(search.toLowerCase()) ||
        dest.city?.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category filter - ONLY SHOW CATEGORIES THAT EXIST IN DATABASE
    if (category && category !== "") {
      results = results.filter(dest => dest.category === category);
    }

    // Wheelchair filter
    if (wheelchair) {
      results = results.filter(dest => dest.wheelchairFriendly === true);
    }

    // Medical filter
    if (medical) {
      results = results.filter(dest => dest.medicalSupport === true);
    }

    setFiltered(results);
  }, [search, category, wheelchair, medical, destinations]);

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setWheelchair(false);
    setMedical(false);
  };

  // Function to handle booking button click
  const handleBookNow = (destination) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first to book a tour!");
      window.location.href = "/login";
    } else {
      // Store destination in localStorage for booking page
      localStorage.setItem("selectedDestination", JSON.stringify(destination));
      window.location.href = "/booking";
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <ThreeDots color="#1a5276" height={80} width={80} />
      </div>
    );
  }

  return (
    <div className="destinations-page">
      <div className="container">
        <h1 className="page-title">Sacred & Historical Places of Uttar Pradesh</h1>
        
        {/* Search and Filter Section */}
        <div className="filters-section">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by city or destination..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All Categories</option>
              <option value="religious">🛕 Religious</option>
              <option value="heritage">🏛️ Heritage</option>
              {/* Removed Modern and Nature as they have no data */}
            </select>

            <label className="filter-checkbox">
              <input 
                type="checkbox" 
                checked={wheelchair} 
                onChange={(e) => setWheelchair(e.target.checked)} 
              />
              <FaWheelchair /> Wheelchair Friendly
            </label>

            <label className="filter-checkbox">
              <input 
                type="checkbox" 
                checked={medical} 
                onChange={(e) => setMedical(e.target.checked)} 
              />
              <FaMedkit /> Medical Support
            </label>
          </div>

          <div className="results-count">
            Found <strong>{filtered.length}</strong> {filtered.length === 1 ? 'destination' : 'destinations'}
          </div>
        </div>

        {/* Destinations Grid */}
        {filtered.length > 0 ? (
          <div className="destinations-grid">
            {filtered.map((dest) => (
              <div key={dest._id} className="destination-card">
                <div className="card-image">
                  <img src={dest.image} alt={dest.name} />
                  {dest.wheelchairFriendly && (
                    <span className="badge wheelchair">♿ Wheelchair</span>
                  )}
                  {dest.medicalSupport && (
                    <span className="badge medical">🏥 Medical</span>
                  )}
                </div>
                
                <div className="card-content">
                  <h3>{dest.name}</h3>
                  <p className="location">
                    <FaMapMarkerAlt /> {dest.city}, {dest.state || "Uttar Pradesh"}
                  </p>
                  <p className="description">
                    {dest.description?.length > 100 
                      ? dest.description.substring(0, 100) + "..." 
                      : dest.description}
                  </p>
                  
                  <div className="card-details">
                    <div className="detail-item">
                      <FaClock /> {dest.days || 1} Day{dest.days > 1 ? 's' : ''}
                    </div>
                    <div className="detail-item price">
                      <FaRupeeSign /> {dest.price || 1500}
                    </div>
                  </div>

                  <div className="languages">
                    {dest.languages?.slice(0, 3).map((lang, idx) => (
                      <span key={idx} className="lang-tag">{lang}</span>
                    ))}
                    {dest.languages?.length > 3 && (
                      <span className="lang-tag">+{dest.languages.length - 3}</span>
                    )}
                  </div>

                  <button 
                    className="book-btn"
                    onClick={() => handleBookNow(dest)}
                  >
                    Book This Tour
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-results">
            <h3>No destinations found matching your criteria</h3>
            <p>Try adjusting your filters or search term</p>
            <button onClick={clearFilters}>Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Destinations;