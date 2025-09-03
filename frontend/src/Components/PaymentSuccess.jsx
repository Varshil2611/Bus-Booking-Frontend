import React from "react";
import { useNavigate } from "react-router-dom";

const PaymentSuccess = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/bussearch");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-4xl p-8 bg-white shadow-xl rounded-lg text-center">
        <h2 className="text-3xl font-semibold mb-6 text-black">Payment Successful!</h2>
        <p className="mb-6">Your booking is confirmed. A confirmation email has been sent to your email address.</p>
        <button
          onClick={handleGoHome}
          className="bg-black text-white py-2 px-8 rounded-md focus:outline-none focus:ring-2 focus:ring-black hover:bg-gray-800"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;
