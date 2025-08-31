import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { parkingSpacesData } from '../data/parkingData';
import './ParkingSpace.css';

const ParkingSpace = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [parkingSpace, setParkingSpace] = useState(null);
  const [bookingData, setBookingData] = useState({
    startDate: '',
    endDate: '',
    startTime: '',
    endTime: '',
    vehicleType: 'car',
    vehicleNumber: ''
  });
  const [showBookingForm, setShowBookingForm] = useState(false);

  useEffect(() => {
    // Find the parking space by ID
    const space = parkingSpacesData.find(space => space.id === parseInt(id));
    setParkingSpace(space);
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBooking = (e) => {
    e.preventDefault();
    alert(`Booking confirmed for ${parkingSpace.title} from ${bookingData.startDate} to ${bookingData.endDate}`);
    setShowBookingForm(false);
  };

  const calculateTotal = () => {
    if (!bookingData.startDate || !bookingData.endDate) return 0;
    
    const start = new Date(bookingData.startDate);
    const end = new Date(bookingData.endDate);
    const hours = Math.ceil((end - start) / (1000 * 60 * 60));
    
    return hours * parkingSpace.price;
  };

  if (!parkingSpace) {
    return <div className="loading">Loading parking space details...</div>;
  }

  return (
    <div className="parking-space-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        <i className="fas fa-arrow-left"></i> Back to Search
      </button>

      <div className="parking-space-header">
        <h1>{parkingSpace.title}</h1>
        <div className="location-rating">
          <div className="location">
            <i className="fas fa-map-marker-alt"></i>
            {parkingSpace.location}
          </div>
          <div className="rating">
            <i className="fas fa-star"></i>
            {parkingSpace.rating} ({parkingSpace.reviews} reviews)
          </div>
        </div>
      </div>

      <div className="parking-space-content">
        <div className="image-gallery">
          <div className="main-image">
            <img src={parkingSpace.image} alt={parkingSpace.title} />
          </div>
        </div>

        <div className="details-section">
          <div className="space-details">
            <h2>Space Details</h2>
            <div className="detail-grid">
              <div className="detail-item">
                <i className="fas fa-expand"></i>
                <span>{parkingSpace.size} sq m</span>
              </div>
              <div className="detail-item">
                <i className="fas fa-car"></i>
                <span>Fits up to {parkingSpace.capacity} vehicles</span>
              </div>
              <div className="detail-item">
                <i className="fas fa-tag"></i>
                <span>${parkingSpace.price}/hour</span>
              </div>
              <div className="detail-item">
                <i className="fas fa-layer-group"></i>
                <span>{parkingSpace.type.replace('_', ' ')}</span>
              </div>
            </div>
          </div>

          <div className="amenities">
            <h2>Amenities</h2>
            <div className="amenities-grid">
              {parkingSpace.amenities.map((amenity, index) => (
                <div key={index} className="amenity-item">
                  <i className="fas fa-check"></i>
                  <span>{amenity.replace('_', ' ')}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="description">
            <h2>Description</h2>
            <p>This {parkingSpace.type.replace('_', ' ')} parking space located in {parkingSpace.location} offers convenient parking with amenities including {parkingSpace.amenities.join(', ').replace(/_/g, ' ')}.</p>
          </div>

          <div className="availability">
            <h2>Availability</h2>
            <p>This space is currently {parkingSpace.available ? 'available' : 'not available'} for booking.</p>
          </div>
        </div>

        <div className="booking-section">
          <div className="booking-card">
            <h2>${parkingSpace.price}/hour</h2>
            <div className="rating">
              <i className="fas fa-star"></i>
              {parkingSpace.rating} • {parkingSpace.reviews} reviews
            </div>
            
            {!showBookingForm ? (
              <button 
                className="book-now-btn"
                onClick={() => setShowBookingForm(true)}
                disabled={!parkingSpace.available}
              >
                {parkingSpace.available ? 'Book Now' : 'Not Available'}
              </button>
            ) : (
              <form className="booking-form" onSubmit={handleBooking}>
                <div className="form-group">
                  <label>Start Date</label>
                  <input
                    type="date"
                    name="startDate"
                    value={bookingData.startDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>End Date</label>
                  <input
                    type="date"
                    name="endDate"
                    value={bookingData.endDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Start Time</label>
                  <input
                    type="time"
                    name="startTime"
                    value={bookingData.startTime}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>End Time</label>
                  <input
                    type="time"
                    name="endTime"
                    value={bookingData.endTime}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Vehicle Type</label>
                  <select
                    name="vehicleType"
                    value={bookingData.vehicleType}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="car">Car</option>
                    <option value="suv">SUV</option>
                    <option value="motorcycle">Motorcycle</option>
                    <option value="truck">Truck</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Vehicle Number</label>
                  <input
                    type="text"
                    name="vehicleNumber"
                    value={bookingData.vehicleNumber}
                    onChange={handleInputChange}
                    placeholder="e.g., KA01AB1234"
                    required
                  />
                </div>
                
                <div className="booking-summary">
                  <h3>Booking Summary</h3>
                  <div className="summary-item">
                    <span>${parkingSpace.price} × {calculateTotal() / parkingSpace.price} hours</span>
                    <span>${calculateTotal().toFixed(2)}</span>
                  </div>
                  <div className="summary-total">
                    <strong>Total</strong>
                    <strong>${calculateTotal().toFixed(2)}</strong>
                  </div>
                </div>
                
                <button type="submit" className="confirm-booking-btn">
                  Confirm Booking
                </button>
                
                <button 
                  type="button" 
                  className="cancel-booking-btn"
                  onClick={() => setShowBookingForm(false)}
                >
                  Cancel
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParkingSpace;