import React, { useEffect, useState } from "react";
import axios from "axios";
import { 
  FaSuitcase, FaMapMarkerAlt, FaCalendar, FaUserTie, 
  FaPhoneAlt, FaDownload, FaExclamationTriangle, FaWhatsapp,
  FaEnvelope, FaUser, FaStar, FaComments, FaTimes
} from "react-icons/fa";
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import "./Dashboard.css";

function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState(null);

  useEffect(() => {
    fetchUserData();
    fetchBookings();
  }, []);

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/auth/me", {
        headers: { Authorization: token }
      });
      setUser(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/bookings/my-bookings", {
        headers: { Authorization: token }
      });
      setBookings(res.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  const handleSOS = () => {
    if (window.confirm("🚨 EMERGENCY ALERT\n\nPress OK to send SOS alert to your family and nearest hospital?")) {
      alert("✅ SOS ALERT SENT!\n\nFamily and authorities notified.\nHelp is on the way!");
    }
  };

  // Function to handle contact guide
  const handleContactGuide = (booking) => {
    const guideInfo = {
      name: booking.guideName || "Ramesh Kumar",
      phone: "+91 98765 43210",
      alternatePhone: "+91 98765 43211",
      email: "guide@aaramyatra.com",
      languages: ["Hindi", "English", "Bhojpuri"],
      experience: "8+ years",
      rating: 4.8,
      totalTours: 156,
      image: "https://via.placeholder.com/100",
      bookingId: booking._id,
      destination: booking.destination,
      date: booking.date
    };
    setSelectedGuide(guideInfo);
    setShowGuideModal(true);
  };

  // Close modal
  const closeModal = () => {
    setShowGuideModal(false);
    setSelectedGuide(null);
  };

  // Function to make phone call (opens phone dialer)
  const makePhoneCall = (phoneNumber) => {
    window.location.href = `tel:${phoneNumber}`;
  };

  // Function to send WhatsApp message
  const sendWhatsApp = (phoneNumber, guideName) => {
    const message = encodeURIComponent(`Hello ${guideName}, I have a booking with Aaram Yatra. I need assistance.`);
    window.open(`https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
  };

  // Function to send email
  const sendEmail = (email, guideName) => {
    const subject = encodeURIComponent(`Query regarding my Aaram Yatra tour`);
    const body = encodeURIComponent(`Dear ${guideName},\n\nI have a booking with Aaram Yatra and I need some assistance.\n\nThank you.`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  // Function to download ticket as PDF
  const downloadTicket = (booking) => {
    const doc = new jsPDF();
    
    // Add header
    doc.setFillColor(26, 82, 118);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.text("AARAM YATRA", 70, 25);
    doc.setFontSize(12);
    doc.text("Senior Citizen Historical Tours", 65, 35);
    
    // Reset text color
    doc.setTextColor(0, 0, 0);
    
    // Ticket Title
    doc.setFontSize(18);
    doc.setTextColor(26, 82, 118);
    doc.text("TICKET CONFIRMATION", 70, 55);
    
    // Draw line
    doc.setDrawColor(211, 84, 0);
    doc.setLineWidth(1);
    doc.line(20, 60, 190, 60);
    
    // Prepare table data
    const today = new Date();
    const formattedDate = today.toLocaleDateString();
    const formattedTime = today.toLocaleTimeString();
    
    const tableData = [
      ["Booking ID:", booking._id || "N/A"],
      ["Destination:", booking.destination || "N/A"],
      ["Travel Date:", booking.date ? new Date(booking.date).toLocaleDateString() : "N/A"],
      ["Number of Persons:", booking.persons?.toString() || "1"],
      ["Medical Needs:", booking.medicalNeeds || "None"],
      ["Guide Language:", booking.guideLanguage || "Hindi"],
      ["Food Preference:", booking.foodPreference || "Veg"],
      ["Pickup Location:", booking.pickupLocation || "Lucknow"],
      ["Guide Name:", booking.guideName || "Ramesh Kumar"],
      ["Guide Contact:", "+91 98765 43210"],
      ["Status:", booking.status || "Confirmed"],
      ["Booking Date:", formattedDate],
      ["Booking Time:", formattedTime]
    ];
    
    // Use autoTable correctly
    autoTable(doc, {
      startY: 70,
      head: [['Field', 'Details']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [26, 82, 118], textColor: [255, 255, 255], fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [240, 240, 240] },
      columnStyles: { 
        0: { cellWidth: 50, fontStyle: 'bold' },
        1: { cellWidth: 120 } 
      },
      margin: { left: 20, right: 20 }
    });
    
    // Add footer
    const finalY = doc.lastAutoTable.finalY || 200;
    
    doc.setFillColor(211, 84, 0);
    doc.rect(20, finalY + 15, 170, 25, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.text("IMPORTANT INFORMATION", 25, finalY + 25);
    doc.setFontSize(8);
    doc.text("• Please carry valid ID proof", 25, finalY + 33);
    doc.text("• Reach pickup location 30 minutes early", 25, finalY + 39);
    doc.text("• For emergency: 1800-200-1100", 25, finalY + 45);
    
    // Add thank you note
    doc.setTextColor(26, 82, 118);
    doc.setFontSize(10);
    doc.text("Thank you for choosing Aaram Yatra!", 60, finalY + 65);
    
    // Save PDF
    const fileName = `AaramYatra_Ticket_${(booking.destination || 'Booking').replace(/\s+/g, '_')}.pdf`;
    doc.save(fileName);
  };

  return (
    <div className="dashboard-page">
      <div className="container">
        <h1 className="page-title">My Travel Dashboard</h1>

        {/* SOS Emergency Button */}
        <div className="sos-section">
          <button className="sos-btn" onClick={handleSOS}>
            <FaExclamationTriangle /> SOS EMERGENCY
          </button>
          <p className="sos-note">Press only in case of emergency - Family and authorities will be alerted</p>
        </div>

        {/* User Profile Summary */}
        {user && (
          <div className="profile-summary">
            <h2>Welcome back, {user.name}! 👋</h2>
            <p>Email: {user.email}</p>
          </div>
        )}

        {/* Active Trip Section */}
        {bookings.filter(b => b.status === "Confirmed").length > 0 && (
          <div className="active-trip">
            <h2>🟢 Active Trip</h2>
            {bookings.filter(b => b.status === "Confirmed").map((booking) => (
              <div key={booking._id} className="trip-card active">
                <div className="trip-header">
                  <h3>{booking.destination}</h3>
                  <span className="status-badge confirmed">Confirmed</span>
                </div>
                <div className="trip-details">
                  <p><FaCalendar /> Date: {new Date(booking.date).toLocaleDateString()}</p>
                  <p><FaUserTie /> Guide: {booking.guideName || "Ramesh Kumar"}</p>
                  <p><FaPhoneAlt /> Guide Contact: +91 98765 43210</p>
                  <p>Medical Needs: {booking.medicalNeeds || "None"}</p>
                </div>
                <div className="trip-actions">
                  <button 
                    className="btn-secondary"
                    onClick={() => handleContactGuide(booking)}
                  >
                    <FaComments /> Contact Guide
                  </button>
                  <button 
                    className="btn-download" 
                    onClick={() => downloadTicket(booking)}
                  >
                    <FaDownload /> Download Ticket
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* My Bookings */}
        <div className="my-bookings">
          <h2>📋 My Bookings</h2>
          {bookings.length === 0 ? (
            <div className="no-bookings">
              <p>No bookings yet. Start your journey today!</p>
              <button className="btn-primary" onClick={() => window.location.href = "/destinations"}>
                Explore Destinations
              </button>
            </div>
          ) : (
            <div className="bookings-list">
              {bookings.map((booking) => (
                <div key={booking._id} className="booking-item">
                  <div className="booking-icon">
                    <FaSuitcase />
                  </div>
                  <div className="booking-info">
                    <h3>{booking.destination}</h3>
                    <p>Booking ID: {booking._id}</p>
                    <p>Date: {new Date(booking.date).toLocaleDateString()}</p>
                    <p>Persons: {booking.persons}</p>
                    <p>Status: <span className={`status-${booking.status?.toLowerCase()}`}>{booking.status}</span></p>
                  </div>
                  <div className="booking-actions">
                    <button 
                      className="btn-view"
                      onClick={() => handleContactGuide(booking)}
                    >
                      <FaUserTie /> Guide
                    </button>
                    <button className="btn-cancel">Cancel</button>
                    <button 
                      className="btn-download" 
                      onClick={() => downloadTicket(booking)}
                    >
                      <FaDownload /> Ticket
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Guide Contact Modal */}
      {showGuideModal && selectedGuide && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <FaTimes />
            </button>
            
            <div className="guide-profile">
              <div className="guide-avatar">
                <FaUser size={50} />
              </div>
              <h2>{selectedGuide.name}</h2>
              <p className="guide-title">Your Tour Guide</p>
              
              <div className="guide-rating">
                <FaStar color="#FFD700" /> {selectedGuide.rating} 
                <span>({selectedGuide.totalTours} tours)</span>
              </div>
            </div>

            <div className="guide-details">
              <div className="detail-row">
                <FaPhoneAlt className="detail-icon" />
                <div>
                  <strong>Primary Contact</strong>
                  <p>{selectedGuide.phone}</p>
                </div>
              </div>
              
              <div className="detail-row">
                <FaWhatsapp className="detail-icon whatsapp" />
                <div>
                  <strong>WhatsApp</strong>
                  <p>{selectedGuide.phone}</p>
                </div>
              </div>
              
              <div className="detail-row">
                <FaEnvelope className="detail-icon" />
                <div>
                  <strong>Email</strong>
                  <p>{selectedGuide.email}</p>
                </div>
              </div>
              
              <div className="detail-row">
                <FaComments className="detail-icon" />
                <div>
                  <strong>Languages</strong>
                  <p>{selectedGuide.languages.join(", ")}</p>
                </div>
              </div>
              
              <div className="detail-row">
                <FaStar className="detail-icon" />
                <div>
                  <strong>Experience</strong>
                  <p>{selectedGuide.experience}</p>
                </div>
              </div>
            </div>

            <div className="guide-actions">
              <button 
                className="action-btn call"
                onClick={() => makePhoneCall(selectedGuide.phone)}
              >
                <FaPhoneAlt /> Call Now
              </button>
              <button 
                className="action-btn whatsapp"
                onClick={() => sendWhatsApp(selectedGuide.phone, selectedGuide.name)}
              >
                <FaWhatsapp /> WhatsApp
              </button>
              <button 
                className="action-btn email"
                onClick={() => sendEmail(selectedGuide.email, selectedGuide.name)}
              >
                <FaEnvelope /> Email
              </button>
            </div>

            <p className="booking-ref">
              Booking: {selectedGuide.destination} on {new Date(selectedGuide.date).toLocaleDateString()}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;