import React, { useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaAmbulance, FaHeadset } from "react-icons/fa";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="contact-page">
      <div className="container">
        <h1 className="page-title">We're Here to Help</h1>

        <div className="contact-grid">
          {/* Contact Info Cards */}
          <div className="contact-info">
            <div className="info-card emergency">
              <div className="info-icon"><FaAmbulance /></div>
              <h3>Emergency Support</h3>
              <p className="emergency-number">📞 1800-200-1100</p>
              <p>24/7 Senior Care Helpline</p>
            </div>

            <div className="info-card">
              <div className="info-icon"><FaPhone /></div>
              <h3>Call Us</h3>
              <p>+91 98765 43210</p>
              <p>Mon-Sat: 9 AM - 8 PM</p>
            </div>

            <div className="info-card">
              <div className="info-icon"><FaEnvelope /></div>
              <h3>Email Us</h3>
              <p>support@aaramyatra.com</p>
              <p>care@aaramyatra.com</p>
            </div>

            <div className="info-card">
              <div className="info-icon"><FaMapMarkerAlt /></div>
              <h3>Visit Us</h3>
              <p>42/108, Civil Lines</p>
              <p>Lucknow, Uttar Pradesh 226001</p>
            </div>

            <div className="info-card">
              <div className="info-icon"><FaClock /></div>
              <h3>Office Hours</h3>
              <p>Monday - Saturday: 9 AM - 8 PM</p>
              <p>Sunday: 10 AM - 4 PM</p>
            </div>

            <div className="info-card">
              <div className="info-icon"><FaHeadset /></div>
              <h3>Senior Care Desk</h3>
              <p>Dedicated support for</p>
              <p>medical & mobility needs</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-container">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label>Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="How can we help you? Ask about tours, medical facilities, special assistance..."
                ></textarea>
              </div>

              <button type="submit" className="btn-primary submit-btn">
                Send Message
              </button>

              {submitted && (
                <div className="success-message">
                  ✅ Thank you! We'll get back to you within 2 hours.
                </div>
              )}
            </form>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>Do you provide wheelchair assistance?</h3>
              <p>Yes, all our tours include wheelchair assistance and ramps at every destination.</p>
            </div>
            <div className="faq-item">
              <h3>Is medical support available during the trip?</h3>
              <p>We have on-call doctors and medical kits available throughout the journey.</p>
            </div>
            <div className="faq-item">
              <h3>Can family members track my location?</h3>
              <p>Yes, we provide live GPS tracking that family can access for peace of mind.</p>
            </div>
            <div className="faq-item">
              <h3>What if I need to cancel my booking?</h3>
              <p>Free cancellation up to 48 hours before the trip. Partial refund after that.</p>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="map-section">
          <h2>Find Us</h2>
          <div className="map-placeholder">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.825532073564!2d80.9462!3d26.8467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd8c9b3b1b1b%3A0x3b3b3b3b3b3b3b!2sLucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: "15px" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;