// App.js (updated with ProtectedRoute)
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SearchFilter from './components/SearchFilter';
import ParkingSpace from './components/ParkingSpace';
import BecomeHost from './components/BecomeHost';
import Login from './components/Login';
import Signup from './components/Signup';
import ProtectedRoute from './components/ProtectedRoute'; // Add this import
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Header */}
        <header>
          <div className="header-content">
            <div className="logo">
              <i className="fas fa-parking"></i>
              <span>ParkEase</span>
            </div>
            <nav>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#how-it-works">How It Works</a></li>
                <li><a href="#list-your-space">List Your Space</a></li>
                <li><a href="#login" className="login-btn">Login</a></li>
                <li><a href="#signup" className="signup-btn">Sign Up</a></li>
              </ul>
            </nav>
          </div>
        </header>

        {/* Main Content with Routes */}
        <main>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            
            {/* Protected Routes */}
            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <SearchFilter />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/parking-space/:id" 
              element={
                <ProtectedRoute>
                  <ParkingSpace />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/become-host" 
              element={
                <ProtectedRoute>
                  <BecomeHost />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>

        {/* Footer */}
        <footer>
          <div className="footer-content">
            <div className="footer-section">
              <h3>About ParkEase</h3>
              <p>We connect vehicle owners with property owners to solve urban parking problems through our trusted platform.</p>
            </div>
            
            <div className="footer-section">
              <h3>Quick Links</h3>
              <a href="#how-it-works">How it Works</a>
              <a href="#list-your-space">List Your Space</a>
              <a href="#trust-safety">Trust & Safety</a>
              <a href="#help">Help Center</a>
            </div>
            
            <div className="footer-section">
              <h3>Contact Us</h3>
              <p><i className="fas fa-envelope"></i> support@parkease.com</p>
              <p><i className="fas fa-phone"></i> +1 (555) 123-4567</p>
              <div className="social-icons">
                <a href="#facebook"><i className="fab fa-facebook"></i></a>
                <a href="#twitter"><i className="fab fa-twitter"></i></a>
                <a href="#instagram"><i className="fab fa-instagram"></i></a>
                <a href="#linkedin"><i className="fab fa-linkedin"></i></a>
              </div>
            </div>
          </div>
          
          <div className="copyright">
            <p>&copy; 2025 ParkEase. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;