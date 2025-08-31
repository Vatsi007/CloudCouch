import React, { useState, useEffect } from 'react';
import './SearchFilter.css';
import { Link } from 'react-router-dom';
import { parkingSpacesData } from '../data/parkingData';

const SearchFilter = () => {
  const [showSearchPanel, setShowSearchPanel] = useState(false);
  const [priceRange, setPriceRange] = useState(20);
  const [parkingSpaces, setParkingSpaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({
    location: '',
    date: '',
    startTime: '',
    endTime: ''
  });
  
  const [filters, setFilters] = useState({
    spaceType: {
      openGround: true,
      garage: false,
      covered: false,
      driveway: false
    },
    amenities: {
      securityCamera: false,
      allHoursAccess: true,
      evCharging: false,
      lighting: false
    },
    vehicleSize: {
      small: true,
      medium: true,
      large: false,
      oversized: false
    }
  });

  // Load parking spaces on component mount
  useEffect(() => {
    setParkingSpaces(parkingSpacesData);
  }, []);

  const handleSearch = () => {
    const locationInput = document.getElementById('location');
    
    if (!locationInput.value) {
      alert('Please enter a location to search for parking spaces.');
      locationInput.focus();
      return;
    }
    
    // Apply filters to the parking spaces
    const filteredSpaces = parkingSpacesData.filter(space => {
      // Filter by space type
      const spaceTypeMatch = 
        (filters.spaceType.openGround && space.type === 'open_ground') ||
        (filters.spaceType.garage && space.type === 'garage') ||
        (filters.spaceType.covered && space.type === 'covered') ||
        (filters.spaceType.driveway && space.type === 'driveway');
      
      if (!spaceTypeMatch) return false;
      
      // Filter by price
      if (space.price > priceRange) return false;
      
      // Filter by vehicle size
      const vehicleSizeMatch = 
        (filters.vehicleSize.small && space.vehicleSize.includes('small')) ||
        (filters.vehicleSize.medium && space.vehicleSize.includes('medium')) ||
        (filters.vehicleSize.large && space.vehicleSize.includes('large')) ||
        (filters.vehicleSize.oversized && space.vehicleSize.includes('oversized'));
      
      if (!vehicleSizeMatch) return false;
      
      return true;
    });
    
    setParkingSpaces(filteredSpaces);
    setShowSearchPanel(false); // Close the panel after search
  };

  const handleFilterChange = (filterType, filterName) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: {
        ...prev[filterType],
        [filterName]: !prev[filterType][filterName]
      }
    }));
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setSearchParams(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const resetFilters = () => {
    setFilters({
      spaceType: {
        openGround: true,
        garage: false,
        covered: false,
        driveway: false
      },
      amenities: {
        securityCamera: false,
        allHoursAccess: true,
        evCharging: false,
        lighting: false
      },
      vehicleSize: {
        small: true,
        medium: true,
        large: false,
        oversized: false
      }
    });
    setPriceRange(20);
    setParkingSpaces(parkingSpacesData);
  };

  return (
    <div className="search-filter-container">
      {/* Results at the top - always visible */}
      <div className="results-header">
      <div className="results-count">
      <h2>Available Parking Spaces</h2>
      <p>{parkingSpaces.length} spots available</p>
      </div>
        <Link to="/become-host" className="become-host-btn">
          <i className="fas fa-home"></i> Become a Host
        </Link>
      </div>

      
      
      {/* Floating search button */}
      {!showSearchPanel && (
        <div className="floating-search-btn-container">
          <button 
            className="floating-search-btn"
            onClick={() => setShowSearchPanel(true)}
          >
            <i className="fas fa-search"></i>
            Find Your Perfect Parking Spot!
          </button>
        </div>
      )}

      {/* Search panel that appears when button is clicked */}
      {showSearchPanel && (
        <div className="search-panel">
          <button 
            className="close-panel-btn"
            onClick={() => setShowSearchPanel(false)}
          >
            <i className="fas fa-times"></i>
          </button>

          <div className="search-hero">
            <div className="search-title">
              <h1>Find the Perfect Parking Spot</h1>
              <p>Book safe and convenient parking spaces in crowded urban areas</p>
            </div>
            
            <div className="search-form">
              <div className="form-group">
                <label htmlFor="location"><i className="fas fa-map-marker-alt"></i> Location</label>
                <input 
                  type="text" 
                  id="location" 
                  placeholder="Where do you need to park?" 
                  value={searchParams.location}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="date"><i className="fas fa-calendar-alt"></i> Date</label>
                <input 
                  type="date" 
                  id="date" 
                  value={searchParams.date}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="start-time"><i className="fas fa-clock"></i> Start Time</label>
                <input 
                  type="time" 
                  id="startTime" 
                  value={searchParams.startTime}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="end-time"><i className="fas fa-clock"></i> End Time</label>
                <input 
                  type="time" 
                  id="endTime" 
                  value={searchParams.endTime}
                  onChange={handleInputChange}
                />
              </div>
              
              <button className="search-button" onClick={handleSearch}>
                <i className="fas fa-search"></i> Search Parking Spaces
              </button>
            </div>
          </div>
          
          <div className="filter-section">
            <div className="filter-title">
              <h2>Filter Results</h2>
              <a href="#reset" onClick={resetFilters} style={{color: '#3498db'}}>Reset Filters</a>
            </div>
            
            <div className="filter-grid">
              <div className="filter-option">
                <h3>Price Range (per hour)</h3>
                <div className="price-slider">
                  <input 
                    type="range" 
                    min="0" 
                    max="50" 
                    value={priceRange} 
                    className="slider" 
                    id="price-range"
                    onChange={(e) => setPriceRange(e.target.value)}
                  />
                  <div className="slider-value">$0 - ${priceRange}</div>
                </div>
              </div>
              
              <div className="filter-option">
                <h3>Space Type</h3>
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      checked={filters.spaceType.openGround}
                      onChange={() => handleFilterChange('spaceType', 'openGround')}
                    /> Open Ground
                  </label>
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      checked={filters.spaceType.garage}
                      onChange={() => handleFilterChange('spaceType', 'garage')}
                    /> Garage
                  </label>
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      checked={filters.spaceType.covered}
                      onChange={() => handleFilterChange('spaceType', 'covered')}
                    /> Covered
                  </label>
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      checked={filters.spaceType.driveway}
                      onChange={() => handleFilterChange('spaceType', 'driveway')}
                    /> Driveway
                  </label>
                </div>
              </div>
              
              <div className="filter-option">
                <h3>Amenities</h3>
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      checked={filters.amenities.securityCamera}
                      onChange={() => handleFilterChange('amenities', 'securityCamera')}
                    /> Security Camera
                  </label>
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      checked={filters.amenities.allHoursAccess}
                      onChange={() => handleFilterChange('amenities', 'allHoursAccess')}
                    /> 24/7 Access
                  </label>
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      checked={filters.amenities.evCharging}
                      onChange={() => handleFilterChange('amenities', 'evCharging')}
                    /> EV Charging
                  </label>
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      checked={filters.amenities.lighting}
                      onChange={() => handleFilterChange('amenities', 'lighting')}
                    /> Lighting
                  </label>
                </div>
              </div>
              
              <div className="filter-option">
                <h3>Vehicle Size</h3>
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      checked={filters.vehicleSize.small}
                      onChange={() => handleFilterChange('vehicleSize', 'small')}
                    /> Small
                  </label>
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      checked={filters.vehicleSize.medium}
                      onChange={() => handleFilterChange('vehicleSize', 'medium')}
                    /> Medium
                  </label>
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      checked={filters.vehicleSize.large}
                      onChange={() => handleFilterChange('vehicleSize', 'large')}
                    /> Large
                  </label>
                  <label className="checkbox-label">
                    <input 
                      type="checkbox" 
                      checked={filters.vehicleSize.oversized}
                      onChange={() => handleFilterChange('vehicleSize', 'oversized')}
                    /> Oversized
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Parking spaces list */}
      {loading ? (
        <div className="loading">Loading parking spaces...</div>
      ) : (
        <div className="parking-list">
          {parkingSpaces.map(space => (
            <div key={space.id} className="parking-card">
              <div className="card-image">
                <img src={space.image} alt={space.title} />
              </div>
              <div className="card-content">
                <h3 className="card-title">{space.title}</h3>
                <div className="card-location">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>{space.location}</span>
                </div>
                <div className="card-details">
                  <div className="detail">
                    <i className="fas fa-car"></i>
                    <span>Up to {space.capacity} cars</span>
                  </div>
                  <div className="detail">
                    <i className="fas fa-expand"></i>
                    <span>{space.size} sq m</span>
                  </div>
                  <div className="detail">
                    <i className="fas fa-star"></i>
                    <span>{space.rating} ({space.reviews})</span>
                  </div>
                </div>
                <div className="card-price">${space.price}/hr</div>
                <Link to={`/parking-space/${space.id}`} className="card-button">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchFilter;