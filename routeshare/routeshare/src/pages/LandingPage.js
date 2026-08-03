import React from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css";

function LandingPage() {
  return (
    <div className="landing-page">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          🚗 <span>RouteShare</span>
        </div>


        <ul className="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#how">How It Works</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>


        <div className="auth-buttons">
          <Link to="/signup" className="signup-btn">
            Sign Up
          </Link>

          <Link to="/login" className="login-btn">
            Login
          </Link>
        </div>
      </nav>



      {/* Hero */}
      <section className="hero">

        <div className="hero-left">

          <span className="badge">
            🚀 Smart Office Ride Sharing
          </span>

          <h1>
            Share Your Ride,
            <br />
            Save Money &
            <br />
            Help The Planet 🌍
          </h1>

          <p>
            RouteShare is an AI-powered office ride sharing platform
            that helps employees travel together, reduce traffic,
            save fuel costs and create a greener future.
          </p>

          <div className="hero-buttons">
            <Link to="/login" className="btn-primary">
              Get Started
            </Link>

            <a href="#features" className="btn-secondary">
              Learn More
            </a>
          </div>

        </div>

        <div className="hero-right">
          <img
            src="https://cdn-icons-png.flaticon.com/512/744/744465.png"
            alt="Car"
          />
        </div>

      </section>

      {/* Statistics */}

      <section className="stats">

        <div className="stat-card">
          <h2>500+</h2>
          <p>Employees</p>
        </div>

        <div className="stat-card">
          <h2>150+</h2>
          <p>Ride Offers</p>
        </div>

        <div className="stat-card">
          <h2>1200+</h2>
          <p>Seats Shared</p>
        </div>

        <div className="stat-card">
          <h2>2 Tons</h2>
          <p>CO₂ Saved</p>
        </div>

      </section>

      {/* Features */}

      <section className="features" id="features">

        <h2>Why Choose RouteShare?</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="icon">🚗</div>
            <h3>Offer Ride</h3>
            <p>Create your daily ride offer within seconds.</p>
          </div>

          <div className="feature-card">
            <div className="icon">👥</div>
            <h3>Find Ride</h3>
            <p>Book rides offered by your colleagues.</p>
          </div>

          <div className="feature-card">
            <div className="icon">💰</div>
            <h3>Save Money</h3>
            <p>Reduce fuel expenses by sharing rides.</p>
          </div>

          <div className="feature-card">
            <div className="icon">🌱</div>
            <h3>Eco Friendly</h3>
            <p>Reduce traffic and carbon emissions.</p>
          </div>

          <div className="feature-card">
            <div className="icon">📍</div>
            <h3>Smart Routes</h3>
            <p>Choose convenient pickup locations.</p>
          </div>

          <div className="feature-card">
            <div className="icon">🔒</div>
            <h3>Secure Access</h3>
            <p>Only company employees can use RouteShare.</p>
          </div>

        </div>

      </section>

      {/* How It Works */}

      <section className="how-section" id="how">

        <h2>How It Works</h2>

        <div className="steps">

          <div className="step">
            <span>1</span>
            <h4>Login</h4>
          </div>

          <div className="arrow">➜</div>

          <div className="step">
            <span>2</span>
            <h4>Offer Ride</h4>
          </div>

          <div className="arrow">➜</div>

          <div className="step">
            <span>3</span>
            <h4>Find Ride</h4>
          </div>

          <div className="arrow">➜</div>

          <div className="step">
            <span>4</span>
            <h4>Book Seat</h4>
          </div>

          <div className="arrow">➜</div>

          <div className="step">
            <span>5</span>
            <h4>Travel Together</h4>
          </div>

        </div>

      </section>

      {/* About */}

      <section className="about" id="about">

        <h2>About RouteShare</h2>

        <p>
          RouteShare is an intelligent office ride sharing platform
          built to connect employees travelling on the same route.
          It minimizes travel costs, reduces pollution and creates
          a smarter workplace commute experience.
        </p>

      </section>

      {/* CTA */}

      <section className="cta">

        <h2>Ready to Start?</h2>

        <p>
          Join RouteShare and experience smarter office commuting.
        </p>

        <Link to="/signup" className="cta-btn">
          Sing Up Now
        </Link>

      </section>

      {/* Footer */}

      <footer className="footer" id="contact">

        <h3>🚗 RouteShare</h3>

        <p>Smart Office Ride Sharing Platform</p>

        <div className="footer-links">
          <a href="#features">Features</a>
          <a href="#how">How It Works</a>
          <a href="#about">About</a>
        </div>

        <p className="copyright">
          © 2026 RouteShare | CDAC Final Project
        </p>

      </footer>

    </div>
  );
}

export default LandingPage;