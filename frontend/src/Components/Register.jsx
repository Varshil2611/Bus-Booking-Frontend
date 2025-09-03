import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newUser = {
      email,
      phoneNumber,
      passwordHash: password,
    };

    try {
    //  const response = await axios.post('https://localhost:7231/api/User', newUser);
    //  console.log(response.data);
      alert('User registered successfully!');
      setEmail('');
      setPhoneNumber('');
      setPassword('');
      navigate('/login');
    } catch (err) {
      setError('Error: Could not register user');
      console.error(err);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow-2xl rounded-lg mt-10">
      <h2 className="text-4xl font-semibold text-center mb-4 text-black">Register</h2>
      
      {/* Error Message */}
      {error && <div className="text-red-500 text-center mb-4">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4 mb-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-800">Email</label>
            <input
              type="email"
              id="email"
              className="mt-2 p-3 border border-black rounded-md w-full bg-white focus:outline-none focus:ring-2 focus:ring-black"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-800">Phone Number</label>
            <input
              type="text"
              id="phoneNumber"
              className="mt-2 p-3 border border-black rounded-md w-full bg-white focus:outline-none focus:ring-2 focus:ring-black"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-800">Password</label>
            <input
              type="password"
              id="password"
              className="mt-2 p-3 border border-black rounded-md w-full bg-white focus:outline-none focus:ring-2 focus:ring-black"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="text-center mb-4">
          <button
            type="submit"
            className="bg-black text-white py-3 px-6 rounded-md focus:outline-none focus:ring-2 focus:ring-black w-full md:w-auto mx-auto hover:bg-gray-800"
          >
            Register
          </button>
        </div>

        <div className="text-center text-gray-500">
          <span>Already have an account?</span>
          <a href="/login" className="text-gray-800 hover:underline">Login</a>
        </div>
      </form>
    </div>
  );
};

export default Register;
