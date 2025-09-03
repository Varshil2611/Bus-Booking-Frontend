import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MdOutlineDoNotDisturbOn, MdCheckCircleOutline, MdAccessibilityNew } from "react-icons/md"; // Different icons

const SeatSelection = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { bus, userEmail } = location.state || {};

  if (!bus) {
    return <div className="text-center text-red-500">No bus data available!</div>;
  }

  const { busID, seatsBooked, seatsAvailable, source, destination, time, price } = bus;

  // Array to simulate seat numbers in a 2-2 bus seat layout (2 columns per row)
  const totalSeats = 20; // Simulate the total number of seats (adjust as needed)
  const seatNumbers = Array.from({ length: totalSeats }, (_, i) => i + 1);

  // Simulate booked seats (this would normally come from backend data)
  const bookedSeats = seatsBooked || [1, 3, 5, 7, 9, 10]; // Example of booked seats
  const availableSeats = seatNumbers.filter(seat => !bookedSeats.includes(seat));

  const rows = [
    [1, 2, " ", 3, 4],
    [5, 6, " ", 7, 8],
    [9, 10, " ", 11, 12],
    [13, 14, " ", 15, 16],
    [17, 18, " ", 19, 20],
  ];

  const [selectedSeats, setSelectedSeats] = useState([]);

  const handleSeatSelect = (seat) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat));
    } else {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const handleBookSeats = () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat.");
      return;
    }

    // Prepare ticket details to pass to the confirmation page
    const ticketInfo = {
      source,
      destination,
      time,
      price,
      selectedSeats,
      busID,
      userEmail,  // Pass the userEmail to the confirmation page
    };

    // Redirect to the confirmation page with ticket info
    navigate("/confirmation", { state: { bus, userEmail, ticketDetails: ticketInfo } });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-xl rounded-lg">
        <h2 className="text-3xl font-semibold text-center mb-6 text-black">Select Your Seats</h2>

        {/* Display user email (could be used to address user on the page) */}
        <div className="text-center mb-6 text-gray-700">
          <h3>Welcome, {userEmail}</h3>
        </div>

        <div className="grid grid-cols-1 gap-6 mb-6">
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex justify-center gap-8">
              {row.map((seat, seatIndex) => {
                if (seat === " ") {
                  // Render aisle as a divider
                  return <div key={seatIndex} className="w-12 h-12"></div>;
                }

                const isBooked = bookedSeats.includes(seat);
                const isAvailable = availableSeats.includes(seat);
                const isSelected = selectedSeats.includes(seat);

                return (
                  <button
                    key={seat}
                    onClick={() => handleSeatSelect(seat)}
                    disabled={isBooked} // Disable button for booked seats
                    className={`w-16 h-16 flex items-center justify-center border-2 rounded-md text-center 
                      ${isBooked ? "bg-red-500 text-white" : 
                        isAvailable ? (isSelected ? "bg-green-500 text-white" : "bg-gray-300 text-black") : 
                        "bg-gray-400 text-gray-600"} 
                      ${isAvailable && !isBooked && !isSelected ? "hover:bg-green-300" : ""} 
                      transition duration-300 ease-in-out transform hover:scale-105`}
                  >
                    {isBooked ? (
                      <MdOutlineDoNotDisturbOn className="text-2xl" />  // Booked icon (smaller)
                    ) : isSelected ? (
                      <MdCheckCircleOutline className="text-2xl" />  // Selected icon (smaller)
                    ) : (
                      seat
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={handleBookSeats}
            className="bg-black text-white py-2 px-8 rounded-md focus:outline-none focus:ring-2 focus:ring-black hover:bg-gray-800 transition duration-300 ease-in-out transform hover:scale-105"
          >
            Book Selected Seats
          </button>
        </div>

        {/* Explanation section with icons moved below email and space added */}
        <div className="text-center mt-8 ml-4">
          <p className="text-sm text-gray-500 flex items-center justify-center">
            <span className="mr-4 text-red-500"><MdOutlineDoNotDisturbOn className="mr-2 text-xl" />Booked</span>
            <span className="mr-4 text-green-500"><MdCheckCircleOutline className="mr-2 text-xl" />Selected</span>
            <span className="text-gray-600"><MdAccessibilityNew className="mr-2 text-xl" />Available</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;
