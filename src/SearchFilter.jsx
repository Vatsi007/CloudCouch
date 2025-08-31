import React, { useState } from 'react';
import './SearchFilter.css'; // We'll create this CSS file

const SearchFilter = () => {
  const [priceRange, setPriceRange] = useState(20);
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

  const handleSearch = () => {
    const locationInput = document.getElementById('location');
    
    if (!locationInput.value) {
      alert('Please enter a location to search for parking spaces.');
      locationInput.focus();
    } else {
      alert('Searching for parking spaces...');
      // In a real application, this would submit the form or make an API call
    }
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

  return (
    <div className="search-filter-container">
      <div className="search-hero">
        <div className="search-title">
          <h1>Find the Perfect Parking Spot</h1>
          <p>Book safe and convenient parking spaces in crowded urban areas</p>
        </div>
        
        <div className="search-form">
          <div className="form-group">
            <label htmlFor="location"><i className="fas fa-map-marker-alt"></i> Location</label>
            <input type="text" id="location" placeholder="Where do you need to park?" />
          </div>
          
          <div className="form-group">
            <label htmlFor="date"><i className="fas fa-calendar-alt"></i> Date</label>
            <input type="date" id="date" />
          </div>
          
          <div className="form-group">
            <label htmlFor="start-time"><i className="fas fa-clock"></i> Start Time</label>
            <input type="time" id="start-time" />
          </div>
          
          <div className="form-group">
            <label htmlFor="end-time"><i className="fas fa-clock"></i> End Time</label>
            <input type="time" id="end-time" />
          </div>
          
          <button className="search-button" onClick={handleSearch}>
            <i className="fas fa-search"></i> Search Parking Spaces
          </button>
        </div>
      </div>
      
      <div className="filter-section">
        <div className="filter-title">
          <h2>Filter Results</h2>
          <a href="#" style={{color: '#3498db'}}>Reset Filters</a>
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
      
      <div className="results-count">
        Showing 8 available parking spaces in Downtown
      </div>
      
      <div className="parking-list">
        {/* Parking Space 1 */}
        <div className="parking-card">
          <div className="card-image">
            <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80" alt="Parking Space" />
          </div>
          <div className="card-content">
            <h3 className="card-title">Secure Downtown Parking</h3>
            <div className="card-location">
              <i className="fas fa-map-marker-alt"></i>
              <span>0.3 miles from center</span>
            </div>
            <div className="card-details">
              <div className="detail">
                <i className="fas fa-car"></i>
                <span>Up to 2 cars</span>
              </div>
              <div className="detail">
                <i className="fas fa-expand"></i>
                <span>40 sq m</span>
              </div>
              <div className="detail">
                <i className="fas fa-star"></i>
                <span>4.8 (42)</span>
              </div>
            </div>
            <div className="card-price">$5.50/hr</div>
            <a href="#" className="card-button">View Details</a>
          </div>
        </div>
        
        {/* Parking Space 2 */}
        <div className="parking-card">
          <div className="card-image">
            <img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80" alt="Parking Space" />
          </div>
          <div className="card-content">
            <h3 className="card-title">City Center Garage</h3>
            <div className="card-location">
              <i className="fas fa-map-marker-alt"></i>
              <span>0.1 miles from center</span>
            </div>
            <div className="card-details">
              <div className="detail">
                <i className="fas fa-car"></i>
                <span>1 car</span>
              </div>
              <div className="detail">
                <i className="fas fa-expand"></i>
                <span>18 sq m</span>
              </div>
              <div className="detail">
                <i className="fas fa-star"></i>
                <span>4.9 (67)</span>
              </div>
            </div>
            <div className="card-price">$8.00/hr</div>
            <a href="#" className="card-button">View Details</a>
          </div>
        </div>
        
        {/* Parking Space 3 */}
        <div className="parking-card">
          <div className="card-image">
            <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80" alt="Parking Space" />
          </div>
          <div className="card-content">
            <h3 className="card-title">Residential Driveway</h3>
            <div className="card-location">
              <i className="fas fa-map-marker-alt"></i>
              <span>0.5 miles from center</span>
            </div>
            <div className="card-details">
              <div className="detail">
                <i className="fas fa-car"></i>
                <span>1 car</span>
              </div>
              <div className="detail">
                <i className="fas fa-expand"></i>
                <span>22 sq m</span>
              </div>
              <div className="detail">
                <i className="fas fa-star"></i>
                <span>4.7 (35)</span>
              </div>
            </div>
            <div className="card-price">$4.00/hr</div>
            <a href="#" className="card-button">View Details</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;