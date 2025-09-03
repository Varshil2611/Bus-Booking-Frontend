import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaBus, FaCheckCircle, FaUserAlt } from "react-icons/fa";

const Confirmation = () => {

  const { state } = useLocation();
  const navigate = useNavigate();
  const { ticketDetails } = state || {};

  if (!ticketDetails) {
    return <div className="text-center text-red-500">No ticket details available!</div>;
  }

  const { source, destination, time, price, selectedSeats, busID, userEmail } = ticketDetails;
  const ticketprice = 300; // Manually passing ticketprice
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleConfirmBooking = async () => {
    setLoading(true);
    setError("");

    // Passing ticketDetails to PaymentPage using navigate with state
    navigate('/payment', { state: { ticketDetails } });
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-lg mt-12">
      <h2 className="text-2xl font-semibold text-center mb-4 text-black">Ticket Details</h2>

      
      <div className="border-t border-b py-3">
        <div className="text-lg font-semibold flex items-center mb-2">
          <FaBus className="mr-2 text-blue-500 text-xl" /> Bus Details
        </div>
        <div className="flex justify-between mb-2 text-sm">
          <div className="font-medium">Source:</div>
          <div>{source}</div>
        </div>
        <div className="flex justify-between mb-2 text-sm">
          <div className="font-medium">Destination:</div>
          <div>{destination}</div>
        </div>
        <div className="flex justify-between mb-2 text-sm">
          <div className="font-medium">Total Price:</div>
          <div>${ticketprice}</div>
        </div>
      </div>

      <div className="py-3">
        <div className="text-lg font-semibold flex items-center mb-2">
          <FaCheckCircle className="mr-2 text-green-500 text-xl" /> Seat Details
        </div>
        <div className="font-medium text-sm">Selected Seats:</div>
        <div className="text-sm">{selectedSeats.join(", ")}</div>
      </div>
      
      <div className="py-3">
        <div className="text-lg font-semibold flex items-center mb-2">
          <FaUserAlt className="mr-2 text-gray-500 text-xl" /> User Information
        </div>
        <div className="font-medium text-sm">Email:</div>
        <div className="text-sm">{userEmail}</div>
      </div>
          
      {error && (
        <div className="text-center text-red-500 mt-4 text-sm">{error}</div>
      )}

      <div className="text-center mt-4">
        <button
          onClick={handleConfirmBooking}
          className="bg-black text-white py-2 px-6 rounded-md focus:outline-none focus:ring-2 focus:ring-black hover:bg-gray-800 transition duration-300 ease-in-out transform hover:scale-105 text-sm"
          disabled={loading}
        >
          {loading ? "Booking..." : "Confirm Booking"}
        </button>
      </div>
    </div>
  );
};

export default Confirmation;
