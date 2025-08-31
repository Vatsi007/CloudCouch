import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './ParkingSpaceDetail.css'; // We'll create this for styling
// Import the same mock data to fetch the specific space's details
import { parkingSpacesData } from '../data/parkingData';

const ParkingSpaceDetail = () => {
  // Get the ID from the URL parameter
  const { id } = useParams();
  const navigate = useNavigate();
  const [parkingSpace, setParkingSpace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDates, setSelectedDates] = useState({
    startDate: '',
    endDate: '',
    startTime: '',
    endTime: ''
  });

  // Simulate fetching the specific parking space details
  useEffect(() => {
    const fetchSpaceDetails = () => {
      setLoading(true);
      try {
        // Find the space with the matching ID
        const space = parkingSpacesData.find(space => space.id === parseInt(id));
        
        if (space) {
          setParkingSpace(space);
        } else {
          // If space not found, redirect to main page
          navigate('/parking', { replace: true });
        }
      } catch (error) {
        console.error('Error fetching space details:', error);
        navigate('/parking', { replace: true });
      }
      setLoading(false);
    };

    fetchSpaceDetails();
  }, [id, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSelectedDates(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBookNow = () => {
    // For now, just log the booking details
    console.log('Booking details:', {
      spaceId: id,
      spaceTitle: parkingSpace.title,
      ...selectedDates
    });
    
    // In a real app, you would:
    // 1. Validate the dates and times
    // 2. Redirect to a booking confirmation page
    // 3. Or open a payment modal
    alert(`Booking request for ${parkingSpace.title} from ${selectedDates.startDate} to ${selectedDates.endDate}`);
  };

  if (loading) {
    return <div className="loading">Loading space details...</div>;
  }

  if (!parkingSpace) {
    return <div className="error">Space not found.</div>;
  }

  return (
    <div className="parking-detail-container">
      {/* Back Button */}
      <Link to="/parking" className="back-button">
        <i className="fas fa-arrow-left"></i> Back to Search
      </Link>

      <div className="detail-content">
        {/* Left Column - Images and Description */}
        <div className="detail-left">
          <div className="image-gallery">
            <img src={parkingSpace.image} alt={parkingSpace.title} className="main-image" />
            {/* You could add more images here */}
          </div>
          
          <div className="description-section">
            <h2>About this space</h2>
            <p>{parkingSpace.description || 'No description available.'}</p>
            
            <div className="amenities-grid">
              <h3>Amenities</h3>
              <div className="amenities-list">
                {parkingSpace.amenities && parkingSpace.amenities.includes('securityCamera') && (
                  <div className="amenity-item">
                    <i className="fas fa-video"></i>
                    <span>Security Camera</span>
                  </div>
                )}
                {parkingSpace.amenities && parkingSpace.amenities.includes('allHoursAccess') && (
                  <div className="amenity-item">
                    <i className="fas fa-clock"></i>
                    <span>24/7 Access</span>
                  </div>
                )}
                {parkingSpace.amenities && parkingSpace.amenities.includes('evCharging') && (
                  <div className="amenity-item">
                    <i className="fas fa-bolt"></i>
                    <span>EV Charging</span>
                  </div>
                )}
                {parkingSpace.amenities && parkingSpace.amenities.includes('lighting') && (
                  <div className="amenity-item">
                    <i className="fas fa-lightbulb"></i>
                    <span>Lighting</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Booking Panel */}
        <div className="detail-right">
          <div className="booking-panel">
            <h2>${parkingSpace.price}/hour</h2>
            <div className="rating">
              <i className="fas fa-star"></i>
              <span>{parkingSpace.rating} ({parkingSpace.reviews} reviews)</span>
            </div>
            
            <div className="booking-form">
              <h3>Select Dates & Times</h3>
              
              <div className="form-group">
                <label>Start Date</label>
                <input
                  type="date"
                  name="startDate"
                  value={selectedDates.startDate}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <label>Start Time</label>
                <input
                  type="time"
                  name="startTime"
                  value={selectedDates.startTime}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <label>End Date</label>
                <input
                  type="date"
                  name="endDate"
                  value={selectedDates.endDate}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <label>End Time</label>
                <input
                  type="time"
                  name="endTime"
                  value={selectedDates.endTime}
                  onChange={handleInputChange}
                />
              </div>
              
              <button 
                className="book-now-button"
                onClick={handleBookNow}
                disabled={!selectedDates.startDate || !selectedDates.endDate}
              >
                <i className="fas fa-calendar-check"></i> Book Now
              </button>
            </div>
            
            <div className="space-details">
              <h3>Space Details</h3>
              <div className="detail-item">
                <i className="fas fa-map-marker-alt"></i>
                <span>{parkingSpace.location}</span>
              </div>
              <div className="detail-item">
                <i className="fas fa-car"></i>
                <span>Fits up to {parkingSpace.capacity} vehicles</span>
              </div>
              <div className="detail-item">
                <i className="fas fa-expand"></i>
                <span>{parkingSpace.size} sq meters</span>
              </div>
              <div className="detail-item">
                <i className="fas fa-tag"></i>
                <span>{parkingSpace.spaceType || 'Open Ground'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParkingSpaceDetail;