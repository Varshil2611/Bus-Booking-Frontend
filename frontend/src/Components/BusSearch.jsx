import React, { useState, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { FaSearch, FaBus, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'; // FontAwesome icons

const BusSearch = () => {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [availableBuses, setAvailableBuses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const location = useLocation();
  const userEmail = location.state?.userEmail || "Guest";

  const locations = [
    "New York",
    "Los Angeles",
    "Chicago",
    "San Francisco",
    "Boston",
    "Washington DC",
    "Surat",
    "Ahmedabad",
  ];

  const today = new Date().toISOString().split("T")[0];

  const handleSearch = useCallback(async () => {
    setError("");
    setLoading(true);
    setAvailableBuses([]);

    if (!source || !destination) {
      setError("Please select both source and destination.");
      setLoading(false);
      return;
    }

    if (source === destination) {
      setError("Source and destination cannot be the same.");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(
        `https://localhost:7221/api/Bus/search?source=${source}&destination=${destination}&departureDate=${date}`,
        {
          params: { source, destination, date },
        }
      );
      const data = response.data;
      if (data.length > 0) {
        const busesWithDateTime = data.map((bus) => {
          const departureDate = bus.departureTime.split("T")[0];
          const departureTime = bus.departureTime.split("T")[1];
          return { ...bus, departureDate, departureTime };
        });
        setAvailableBuses(busesWithDateTime);
      } else {
        setError("No buses found for this route.");
      }
    } catch (err) {
      if (err.response) {
        setError("Error:", err);
      } else if (err.request) {
        setError("No response received from the server.");
      } else {
        setError("An error occurred while making the request.");
      }
    } finally {
      setLoading(false);
    }
  }, [source, destination, date]);

  const handleBooking = (bus) => {
    navigate("/seatselection", {
      state: { bus, userEmail },
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-lg ">
      <h2 className="text-4xl font-semibold text-center mb-6 text-black">Bus Route Search</h2>

      <div className="mb-4 text-center text-gray-700">
        <h3>Hello, {userEmail}</h3>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-6">
       \
        <div className="w-full md:w-1/3 relative">
          <FaMapMarkerAlt className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-600" />
          <select
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="p-4 pl-12 border border-black rounded-md w-full bg-white focus:outline-none focus:ring-2 focus:ring-black"
          >
            <option value="" disabled>Select Source Location</option>
            {locations.filter((location) => location !== destination).map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>


        <div className="w-full md:w-1/3 relative">
          <FaMapMarkerAlt className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-600" />
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="p-4 pl-12 border border-black rounded-md w-full bg-white focus:outline-none focus:ring-2 focus:ring-black"
            >
            <option value="" disabled>Select Destination Location</option>
            {locations.filter((location) => location !== source).map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>
        {/*Date Input for Booking Date */}
        <div className="w-full md:w-1/3 relative">
          <FaCalendarAlt className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-600" />
          <input
          type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="p-4 pl-12 border border-black rounded-md w-full bg-white focus:outline-none focus:ring-2 focus:ring-black"
            min={today}
          />
        </div>
      </div>

      <button
        onClick={handleSearch}
        className="bg-black text-white py-3 px-6 rounded-md focus:outline-none focus:ring-2 focus:ring-black w-full md:w-auto mx-auto hover:bg-gray-800"
      >
        <FaSearch className="inline mr-2" /> Search Buses
      </button>

      {/*Loading For Waiting from the Server */}
      {loading && (
        <div className="mt-8 text-center">
          <span className="text-gray-600">Loading buses...</span>
        </div>
      )}
      
      {error && (
        <div className="mt-8 text-center text-red-500 font-semibold">
          {error}
        </div>
      )}

      <div className="mt-8">
        {availableBuses.length === 0 && !loading && !error ? (
          <p className="text-center text-red-500 font-semibold">No buses available for this route.</p>
        ) : (
          <div className="space-y-6">
            {availableBuses.map((bus) => (
              <div
                key={bus.id}
                className="border border-black rounded-lg shadow-xl p-6 bg-white hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-semibold text-black">
                    <FaBus className="inline mr-2" /> {bus.busNumber}
                  </h3>
                  <span className="text-sm text-gray-600">Seats Available: <strong>{bus.seatsAvailable.length}</strong></span>
                </div>
                <div className="text-black mb-4">
                  <p><strong>Source:</strong> {bus.source}</p>
                  <p><strong>Destination:</strong> {bus.destination}</p>
                  <p><strong>Date:</strong> {bus.departureDate}</p>
                  <p><strong>Time:</strong> {bus.departureTime}</p>
                </div>

                <div className="mt-4 text-center">
                  <button
                    className="bg-black text-white py-2 px-6 rounded-md focus:outline-none focus:ring-2 focus:ring-black hover:bg-gray-800"
                    onClick={() => handleBooking(bus)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BusSearch;