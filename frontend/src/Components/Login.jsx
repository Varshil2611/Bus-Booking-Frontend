import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    localStorage.setItem("userEmail", email);     
    navigate("/bussearch", { state: { userEmail: email } });
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white shadow-2xl rounded-lg mt-10">
      <h2 className="text-4xl font-semibold text-center mb-4 text-black">Login</h2>

      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4 mb-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-800">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 p-3 border border-black rounded-md w-full bg-white focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-800">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 p-3 border border-black rounded-md w-full bg-white focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="Enter your password"
              required
            />
          </div>
        </div>

        <div className="text-center mb-4">
          <button
            type="submit"
            className="bg-black text-white py-3 px-6 rounded-md focus:outline-none focus:ring-2 focus:ring-black w-full md:w-auto mx-auto hover:bg-gray-800"
          >
            Login
          </button>
        </div>

        <div className="text-center text-gray-500">
          <span>Don't have an account?</span>
          <a href="/register" className="text-gray-800 hover:underline">Register</a>
        </div>
      </form>
    </div>
  );
};

export default Login;
