const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock database of parking spaces
const parkingSpaces = [
  {
    id: 1,
    title: "Secure Downtown Parking",
    location: "Downtown, Bangalore",
    latitude: 12.9716,
    longitude: 77.5946,
    price: 5.50,
    size: 40,
    capacity: 2,
    type: "openGround",
    amenities: ["securityCamera", "lighting"],
    vehicleSize: ["small", "medium"],
    rating: 4.8,
    reviews: 42,
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    available: true
  },
  {
    id: 2,
    title: "City Center Garage",
    location: "City Center, Bangalore",
    latitude: 12.9750,
    longitude: 77.5925,
    price: 8.00,
    size: 18,
    capacity: 1,
    type: "garage",
    amenities: ["securityCamera", "allHoursAccess", "lighting"],
    vehicleSize: ["small"],
    rating: 4.9,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    available: true
  },
  {
    id: 3,
    title: "Residential Driveway",
    location: "Residential Area, Bangalore",
    latitude: 12.9780,
    longitude: 77.5900,
    price: 4.00,
    size: 22,
    capacity: 1,
    type: "driveway",
    amenities: ["lighting"],
    vehicleSize: ["small", "medium"],
    rating: 4.7,
    reviews: 35,
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    available: true
  },
  // Add more parking spaces as needed
];

// API endpoint to search parking spaces
app.post('/api/search-parking', (req, res) => {
  const { location, date, startTime, endTime, filters } = req.body;
  
  // Basic filtering based on location (in a real app, you'd use geolocation)
  let results = parkingSpaces;
  
  if (location && location.trim() !== '') {
    results = results.filter(space => 
      space.location.toLowerCase().includes(location.toLowerCase())
    );
  }
  
  // Filter by space type
  if (filters && filters.spaceType) {
    const selectedTypes = Object.keys(filters.spaceType).filter(
      key => filters.spaceType[key]
    );
    if (selectedTypes.length > 0) {
      results = results.filter(space => selectedTypes.includes(space.type));
    }
  }
  
  // Filter by amenities
  if (filters && filters.amenities) {
    const selectedAmenities = Object.keys(filters.amenities).filter(
      key => filters.amenities[key]
    );
    if (selectedAmenities.length > 0) {
      results = results.filter(space =>
        selectedAmenities.every(amenity => space.amenities.includes(amenity))
      );
    }
  }
  
  // Filter by vehicle size
  if (filters && filters.vehicleSize) {
    const selectedSizes = Object.keys(filters.vehicleSize).filter(
      key => filters.vehicleSize[key]
    );
    if (selectedSizes.length > 0) {
      results = results.filter(space =>
        selectedSizes.some(size => space.vehicleSize.includes(size))
      );
    }
  }
  
  // Filter by price range
  if (filters && filters.priceRange) {
    results = results.filter(space => space.price <= filters.priceRange);
  }
  
  res.json({
    success: true,
    count: results.length,
    results
  });
});

// API endpoint to get all parking spaces (for initial load)
app.get('/api/parking-spaces', (req, res) => {
  res.json({
    success: true,
    count: parkingSpaces.length,
    results: parkingSpaces
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
// Get single parking space by ID
app.get('/api/parking-space/:id', (req, res) => {
  const spaceId = parseInt(req.params.id);
  const parkingSpace = parkingSpaces.find(space => space.id === spaceId);
  
  if (!parkingSpace) {
    return res.status(404).json({
      success: false,
      message: 'Parking space not found'
    });
  }
  
  res.json({
    success: true,
    result: parkingSpace
  });
});

// Booking endpoint
app.post('/api/book-parking', (req, res) => {
  const { spaceId, startDate, endDate, startTime, endTime, vehicleType, vehicleNumber } = req.body;
  
  // In a real app, you'd save this to a database
  console.log('Booking received:', req.body);
  
  res.json({
    success: true,
    message: 'Booking request received',
    bookingId: Math.random().toString(36).substr(2, 9),
    total: calculateTotal(startDate, endDate, 5.50) // You'd get price from DB
  });
});

function calculateTotal(startDate, endDate, pricePerHour) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const hours = Math.ceil((end - start) / (1000 * 60 * 60));
  return hours * pricePerHour;
}