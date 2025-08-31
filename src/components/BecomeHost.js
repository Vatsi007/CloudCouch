import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BecomeHost.css';

const BecomeHost = () => {
  const navigate = useNavigate();
  const [hostForm, setHostForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    spaceType: '',
    spaceSize: '',
    capacity: '',
    price: '',
    amenities: [],
    description: '',
    images: [], // Added images array
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setHostForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setHostForm(prev => ({
        ...prev,
        amenities: [...prev.amenities, value]
      }));
    } else {
      setHostForm(prev => ({
        ...prev,
        amenities: prev.amenities.filter(amenity => amenity !== value)
      }));
    }
  };

  const handleImageChange = (e) => {
    // For file input, we get the files from e.target.files
    setHostForm(prev => ({
      ...prev,
      images: Array.from(e.target.files)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Create a FormData object to handle file uploads
    const submissionData = new FormData();
    
    // Append all text fields
    Object.keys(hostForm).forEach(key => {
      if (key !== 'images' && key !== 'amenities') {
        submissionData.append(key, hostForm[key]);
      }
    });
    
    // Append amenities as a JSON string or individual items
    submissionData.append('amenities', JSON.stringify(hostForm.amenities));
    
    // Append each image file
    hostForm.images.forEach((image, index) => {
      submissionData.append(`images`, image);
    });

    console.log('Submitting FormData:', submissionData);
    
    // Example of how you might submit to your backend
    try {
      // const response = await fetch('/api/host/parking-space', {
      //   method: 'POST',
      //   body: submissionData, // Note: don't set Content-Type header, browser will set it with boundary
      // });
      // const result = await response.json();
      // console.log('Success:', result);
      
      // Show success message
      alert('Thank you for your interest in becoming a host! We will review your submission.');
      navigate('/');
    } catch (error) {
      console.error('Error:', error);
      alert('There was an error submitting your application. Please try again.');
    }
  };

  return (
    <div className="become-host-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        <i className="fas fa-arrow-left"></i> Back
      </button>

      <div className="host-header">
        <h1>Become a ParkEase Host</h1>
        <p>Earn money by renting out your parking space</p>
      </div>

      <form className="host-form" onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="form-section">
          <h2>Contact Information</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={hostForm.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={hostForm.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                value={hostForm.phone}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h2>Parking Space Details</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Address *</label>
              <input
                type="text"
                name="address"
                value={hostForm.address}
                onChange={handleInputChange}
                placeholder="Full address of your parking space"
                required
              />
            </div>
            <div className="form-group">
              <label>Space Type *</label>
              <select
                name="spaceType"
                value={hostForm.spaceType}
                onChange={handleInputChange}
                required
              >
                <option value="">Select space type</option>
                <option value="open_ground">Open Ground</option>
                <option value="garage">Garage</option>
                <option value="driveway">Driveway</option>
                <option value="underground">Underground</option>
                <option value="commercial">Commercial Lot</option>
                <option value="private_garage">Private Garage</option>
              </select>
            </div>
            <div className="form-group">
              <label>Space Size (sq m) *</label>
              <input
                type="number"
                name="spaceSize"
                value={hostForm.spaceSize}
                onChange={handleInputChange}
                min="1"
                required
              />
            </div>
            <div className="form-group">
              <label>Vehicle Capacity *</label>
              <input
                type="number"
                name="capacity"
                value={hostForm.capacity}
                onChange={handleInputChange}
                min="1"
                required
              />
            </div>
            <div className="form-group">
              <label>Price per Hour ($) *</label>
              <input
                type="number"
                name="price"
                value={hostForm.price}
                onChange={handleInputChange}
                min="1"
                step="0.5"
                required
              />
            </div>
          </div>
        </div>

        {/* New Image Upload Section */}
        <div className="form-section">
          <h2>Parking Space Images</h2>
          <div className="form-group">
            <label>Upload Images (Multiple allowed) *</label>
            <input 
              type="file" 
              name="images"
              onChange={handleImageChange}
              multiple // Allow multiple file selection
              accept="image/*" // Accept only image files
              required 
            />
            <small>Select clear photos showing different angles of your parking space</small>
            {hostForm.images.length > 0 && (
              <div className="image-preview-note">
                <small>{hostForm.images.length} image(s) selected</small>
              </div>
            )}
          </div>
        </div>

        <div className="form-section">
          <h2>Amenities</h2>
          <div className="amenities-checkbox">
            <label className="checkbox-label">
              <input
                type="checkbox"
                value="security_camera"
                onChange={handleCheckboxChange}
              /> Security Camera
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                value="lighting"
                onChange={handleCheckboxChange}
              /> Lighting
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                value="24_7_access"
                onChange={handleCheckboxChange}
              /> 24/7 Access
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                value="ev_charging"
                onChange={handleCheckboxChange}
              /> EV Charging
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                value="covered"
                onChange={handleCheckboxChange}
              /> Covered
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                value="security_guard"
                onChange={handleCheckboxChange}
              /> Security Guard
            </label>
          </div>
        </div>

        <div className="form-section">
          <h2>Description</h2>
          <div className="form-group">
            <label>Describe your parking space *</label>
            <textarea
              name="description"
              value={hostForm.description}
              onChange={handleInputChange}
              rows="4"
              placeholder="Tell potential guests about your parking space, its features, and any special instructions..."
              required
            ></textarea>
          </div>
        </div>

        <button type="submit" className="submit-host-btn">
          Submit Application
        </button>
      </form>
    </div>
  );
};

export default BecomeHost;