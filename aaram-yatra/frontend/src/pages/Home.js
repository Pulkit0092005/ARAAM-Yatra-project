import { Link } from "react-router-dom";
import { FaWheelchair, FaMedkit, FaUserShield, FaClock, FaMapMarkedAlt, FaPhoneAlt } from "react-icons/fa";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Historical Yatra, Made Easy for Seniors</h1>
          <p>Discover the sacred and historical wonders of Uttar Pradesh with comfort, safety, and dignity</p>
          <Link to="/destinations" className="hero-btn">Start Exploring →</Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2 className="section-title">Why Choose Aaram Yatra?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">♿</div>
            <h3>Wheelchair Friendly</h3>
            <p>All destinations have wheelchair access and ramps at every site</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏥</div>
            <h3>Medical Support</h3>
            <p>On-call doctors and medical kits available during entire journey</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Safety First</h3>
            <p>Live GPS tracking for family members and SOS emergency button</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⏰</div>
            <h3>Flexible Pace</h3>
            <p>Slow-paced tours with frequent rest stops for senior citizens</p>
          </div>
        </div>
      </section>

      {/* Popular Destinations Preview */}
      <section className="preview">
        <h2 className="section-title">Popular Destinations</h2>
        <div className="preview-grid">
          <div className="preview-card">
            <img src="https://media.istockphoto.com/id/159371791/photo/taj-mahal-india.jpg?s=2048x2048&w=is&k=20&c=tudY9LuvTvGxOVlYv607o0QCa0O0OcBBctArgfd2qk4=" alt="Taj Mahal" />
            <div className="preview-info">
              <h3>Taj Mahal, Agra</h3>
              <p>One of Seven Wonders of the World</p>
              <span className="tag">♿ Wheelchair</span>
            </div>
          </div>
          <div className="preview-card">
            <img src="https://upload.wikimedia.org/wikipedia/commons/f/ff/Kashi_Vishwanath.jpg" alt="Kashi Vishwanath" />
            <div className="preview-info">
              <h3>Kashi Vishwanath, Varanasi</h3>
              <p>Sacred temple with VIP darshan for seniors</p>
              <span className="tag">🏥 Medical</span>
            </div>
          </div>
          <div className="preview-card">
            <img src="https://akhilbharat.in/wp-content/uploads/2025/10/Gemini_Generated_Image_wzfldmwzfldmwzfl-Edited-1-1024x581.png" alt="Ram Mandir" />
            <div className="preview-info">
              <h3>Ram Mandir, Ayodhya</h3>
              <p>Grand temple with e-rickshaw facility</p>
              <span className="tag">♿ Wheelchair</span>
            </div>
          </div>
        </div>
        <div className="preview-btn">
          <Link to="/destinations" className="btn-primary">View All 20+ Destinations →</Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-number">20+</div>
            <div className="stat-label">Sacred Sites</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">15+</div>
            <div className="stat-label">Wheelchair Friendly</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Medical Support</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">1000+</div>
            <div className="stat-label">Happy Seniors</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content">
          <h2>Ready for a Comfortable Yatra?</h2>
          <p>Book your tour today with special assistance for senior citizens</p>
          <Link to="/contact" className="cta-btn">Contact Us Now</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;