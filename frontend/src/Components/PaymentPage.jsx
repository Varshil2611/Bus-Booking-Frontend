import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";
import { FaCheckCircle } from "react-icons/fa";

const stripePromise = loadStripe("publishable-key");

const PaymentPage = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { ticketDetails } = state || {}; 

  const { source, destination, time, price, selectedSeats, busID } = ticketDetails;

  const userEmail = localStorage.getItem("userEmail");
  if (!userEmail) {
    alert("Please log in to complete the booking.");
    navigate("/login"); 
    return;
  }

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(false); 

  const user = () => {
    const user = JSON.parse(localStorage.getItem("user"));  
    return user;
  }

  const stripe = useStripe();
  const elements = useElements();

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
  
    if (!stripe || !elements) {
      setErrorMessage("Stripe.js has not loaded yet.");
      setLoading(false);
      return;
    }
  
    try {
      const response = await axios.post("https://localhost:7221/api/Booking", {
        BusID: busID,
        SeatNumber: selectedSeats[0],
        Email: userEmail,
        Price : 300
      });
  
      const { clientSecret } = response.data;  
   
      if (!clientSecret) {
        console.log("Error ClientSecret Missing!");
        setErrorMessage("Client secret is missing.");
        setLoading(false);
        return;
      }
        
      const paymentMethodRequest = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),         
          billing_details: {
            email: userEmail,
          },
        },
      });
  
      if (paymentMethodRequest.error) {
        setErrorMessage(paymentMethodRequest.error.message);
        setLoading(false);
      } else {
        setPaymentSuccess(true);  
        setLoading(false);
        setTimeout(() => {
          navigate("/payment-success"); 
        }, 2000)
      }
    } catch (error) {
      console.error("Error during payment process:", error);
      setErrorMessage("There was an error processing your payment. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="max-w-lg mx-auto p-8 bg-white shadow-xl rounded-lg">
        <h2 className="text-3xl font-semibold text-center mb-6 text-black">Payment Details</h2>

        {paymentSuccess ? (
          <div className="text-center">
            <FaCheckCircle size={60} color="green" className="mx-auto mb-4 animate__animated animate__fadeIn animate__delay-1s" />
            <h3 className="text-xl text-green-600">Payment Successful!</h3>
            <p className="text-lg text-gray-500 mt-2">Your booking is confirmed, and we're excited to have you on board!</p>
            <div className="mt-4">
              <button
                onClick={() => navigate("/payment-success")}
                className="bg-green-500 text-white py-2 px-8 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 hover:bg-green-600 transition duration-300 ease-in-out transform hover:scale-105"
              >
                Go to Success Page
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePaymentSubmit}>
            <div className="mb-4">
              <label htmlFor="cardHolderName" className="block text-gray-700">Cardholder Name</label>
              <input
                type="text"
                id="cardHolderName"
                name="cardHolderName"
                className="w-full p-2 border rounded-md"
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="cardNumber" className="block text-gray-700">Card Number</label>
              <CardElement
                id="cardNumber"
                className="w-full p-2 border rounded-md"
                options={{
                  style: {
                    base: {
                      fontSize: '16px',
                      color: '#32325d',
                      letterSpacing: '0.025em',
                      fontFamily: 'Arial, sans-serif',
                      "::placeholder": {
                        color: "#aab7c4",
                      },
                    },
                  },
                }}
              />
            </div>

            <div className="mb-4 flex space-x-4">
              <div className="w-1/2">
                <label htmlFor="cardExpiry" className="block text-gray-700">Expiry Date</label>
                <input
                  type="text"
                  id="cardExpiry"
                  name="cardExpiry"
                  className="w-full p-2 border rounded-md"
                  maxLength="5" 
                  required
                />
              </div>
              <div className="w-1/2">
                <label htmlFor="cardCVC" className="block text-gray-700">CVC</label>
                <input
                  type="password"
                  id="cardCVC"
                  name="cardCVC"
                  className="w-full p-2 border rounded-md"
                  maxLength="3" 
                  required
                />
              </div>
            </div>

            {errorMessage && <div className="text-red-500 text-center">{errorMessage}</div>}

            <div className="text-center mt-6">
              <button
                type="submit"
                className="bg-black text-white py-2 px-8 rounded-md focus:outline-none focus:ring-2 focus:ring-black hover:bg-gray-800 transition duration-300 ease-in-out transform hover:scale-105"
                disabled={loading}
              >
                {loading ? "Processing Payment..." : "Pay Now"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;



// import React, { useState } from 'react';
// import { CreditCard, Lock, CheckCircle } from 'lucide-react';

// const CreditCardForm = () => {
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [isComplete, setIsComplete] = useState(false);
//   const [isCardFlipped, setIsCardFlipped] = useState(false);
//   const [formData, setFormData] = useState({
//     cardNumber: '',
//     cardName: '',
//     expiryDate: '',
//     cvv: ''
//   });
//   const [errors, setErrors] = useState({});

//   const validateForm = () => {
//     const newErrors = {};
    
//     if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
//       newErrors.cardNumber = 'Please enter a valid 16-digit card number';
//     }

//     if (!formData.cardName.trim()) {
//       newErrors.cardName = 'Cardholder name is required';
//     }

//     if (!/^\d{2}\/\d{2}$/.test(formData.expiryDate)) {
//       newErrors.expiryDate = 'Please enter a valid date (MM/YY)';
//     }

//     if (!/^\d{3,4}$/.test(formData.cvv)) {
//       newErrors.cvv = 'Please enter a valid CVV';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handlePaymentSubmit = async (e) => {
//         e.preventDefault();
//         // setLoading(true);
//         // setErrorMessage("");
      
//         if (!stripe || !elements) {
//          console.log("Stripe.js has not loaded yet.");
//           // setLoading(false);
//           return;
//         }
      
//         try {
//           const response = await axios.post("https://localhost:7221/api/Booking", {
//             BusID: busID,
//             SeatNumber: selectedSeats[0],
//             Email: userEmail,
//             Price : 300
            
//           });
      
//           const { clientSecret } = response.data;  
       
//           if (!clientSecret) {
//             setErrorMessage("Client secret is missing.");
//             setLoading(false);
//             return;
//           }
            
//           const paymentMethodRequest = await stripe.confirmCardPayment(clientSecret, {
//             payment_method: {
//               card: elements.getElement(CardElement),         
//               billing_details: {
//                 email: userEmail,
//               },
//             },
//           });
      
//           if (paymentMethodRequest.error) {
//             // setErrorMessage(paymentMethodRequest.error.message);
//             // setLoading(false);
//           } else {
//             alert("Payment successful!");
//             navigate("/payment-success"); 
//           }
//         } catch (error) {
//           console.error("Error during payment process:", error);
//           // setErrorMessage("There was an error processing your payment. Please try again.");
//           // setLoading(false);
//         }
//       };
      

//   const formatCardNumber = (value) => {
//     const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
//     const matches = v.match(/\d{4,16}/g);
//     const match = (matches && matches[0]) || '';
//     const parts = [];

//     for (let i = 0, len = match.length; i < len; i += 4) {
//       parts.push(match.substring(i, i + 4));
//     }

//     if (parts.length) {
//       return parts.join(' ');
//     } else {
//       return value;
//     }
//   };

//   const handleChange = (e) => {
//     let { name, value } = e.target;
    
//     if (name === 'cardNumber') {
//       value = formatCardNumber(value);
//     }
    
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));

//     if (errors[name]) {
//       setErrors(prev => ({
//         ...prev,
//         [name]: ''
//       }));
//     }
//   };

//   const handleFocus = (e) => {
//     setIsCardFlipped(e.target.name === 'cvv');
//   };

//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();
    
//   //   if (!validateForm()) {
//   //     return;
//   //   }

//   //   setIsProcessing(true);

//   //   try {
//   //     await new Promise(resolve => setTimeout(resolve, 2000));
//   //     setIsComplete(true);
//   //   } catch (error) {
//   //     setErrors({ submit: 'Transaction failed. Please try again.' });
//   //   } finally {
//   //     setIsProcessing(false);
//   //   }
//   // };

//   const CardPreview = () => (
//     <div className="relative w-96 h-56 mx-auto mb-8">
//       <div className={`absolute w-full h-full transition-transform duration-500 ${isCardFlipped ? 'rotate-y-180 invisible' : 'rotate-0 visible'}`}>
//         {/* Front of card */}
//         <div className="w-full h-full bg-gray-700 rounded-xl p-6 text-white shadow-lg">
//           <div className="h-12">
//             <CreditCard className="h-10 w-10" />
//           </div>
//           <div className="mt-4">
//             <p className="font-mono text-2xl tracking-wider">
//               {formData.cardNumber || '•••• •••• •••• ••••'}
//             </p>
//           </div>
//           <div className="mt-4 flex justify-between">
//             <div>
//               <p className="text-xs opacity-75">Card Holder</p>
//               <p className="font-medium tracking-wider">
//                 {formData.cardName || 'YOUR NAME'}
//               </p>
//             </div>
//             <div>
//               <p className="text-xs opacity-75">Expires</p>
//               <p className="font-medium tracking-wider">
//                 {formData.expiryDate || 'MM/YY'}
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Back of card */}
//       <div className={`absolute w-full h-full transition-transform duration-500 ${isCardFlipped ? 'rotate-0 visible' : 'rotate-y-180 invisible'}`}>
//         <div className="w-full h-full bg-gray-700 rounded-xl shadow-lg">
//           <div className="w-full h-12 bg-gray-800 mt-4" />
//           <div className="px-6 mt-8">
//             <div className="flex justify-end items-center bg-white h-10 rounded">
//               <p className="mr-4 font-mono">{formData.cvv || '•••'}</p>
//             </div>
//             <p className="text-white text-xs mt-2 opacity-75 text-right">CVV</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   if (isComplete) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
//         <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
//           <div className="text-center space-y-4">
//             <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
//             <h2 className="text-xl font-semibold">Payment Successful!</h2>
//             <p className="text-gray-600">Your transaction has been completed successfully.</p>
//             <button 
//               onClick={() => window.location.reload()}
//               className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
//             >
//               Make Another Payment
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
//       <div className="w-full max-w-2xl bg-white rounded-lg shadow-md">
//         <div className="p-6 border-b border-gray-200">
//           <div className="flex items-center justify-between">
//             <h2 className="text-xl font-semibold">Card Payment</h2>
//             <div className="flex items-center gap-2 text-sm text-gray-600">
//               <Lock className="h-4 w-4" />
//               <span>Secure Payment</span>
//             </div>
//           </div>
//         </div>
        
//         <div className="p-6">
//           <CardPreview />
          
//           <form onSubmit={handlePaymentSubmit} className="space-y-6 max-w-md mx-auto">
//             <div>
//               <label className="block text-sm font-medium text-gray-700">Card Number</label>
//               <div className="mt-1 relative">
//                 <input
//                   type="text"
//                   name="cardNumber"
//                   value={formData.cardNumber}
//                   onChange={handleChange}
//                   onFocus={handleFocus}
//                   maxLength="19"
//                   className="block w-full rounded-md border border-gray-300 px-3 py-2 pr-10 "
//                   placeholder="1234 5678 9012 3456"
//                 />
//                 <CreditCard className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
//               </div>
//               {errors.cardNumber && (
//                 <p className="mt-1 text-sm text-red-600">{errors.cardNumber}</p>
//               )}
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700">Cardholder Name</label>
//               <input
//                 type="text"
//                 name="cardName"
//                 value={formData.cardName}
//                 onChange={handleChange}
//                 onFocus={handleFocus}
//                 className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
//                 placeholder="John Doe"
//               />
//               {errors.cardName && (
//                 <p className="mt-1 text-sm text-red-600">{errors.cardName}</p>
//               )}
//             </div>

//             <div className="grid grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Expiry Date</label>
//                 <input
//                   type="text"
//                   name="expiryDate"
//                   value={formData.expiryDate}
//                   onChange={handleChange}
//                   onFocus={handleFocus}
//                   placeholder="MM/YY"
//                   maxLength="5"
//                   className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 "
//                 />
//                 {errors.expiryDate && (
//                   <p className="mt-1 text-sm text-red-600">{errors.expiryDate}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">CVV</label>
//                 <input
//                   type="password"
//                   name="cvv"
//                   value={formData.cvv}
//                   onChange={handleChange}
//                   onFocus={handleFocus}
//                   maxLength="3"
//                   className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 "
//                   placeholder="123"
//                 />
//                 {errors.cvv && (
//                   <p className="mt-1 text-sm text-red-600">{errors.cvv}</p>
//                 )}
//               </div>
//             </div>

//             {errors.submit && (
//               <div className="text-red-600 text-sm text-center">{errors.submit}</div>
//             )}

//             <button
//               type="submit"
//               disabled={isProcessing}
//               className="w-full bg-gray-700 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
//             >
//               {isProcessing ? (
//                 <span className="flex items-center justify-center gap-2">
//                   <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
//                   </svg>
//                   Processing...
//                 </span>
//               ) : (
//                 'Pay Now'
//               )}
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreditCardForm;