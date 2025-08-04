import React, { useState } from "react";
import AuthLayout from "../../components/Layouts/Authlayout";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import ApiService from "../../Services/ApiService";
import RoutesPath from "../../Utils/RoutesPath";

function Forgot() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
              toast.error("Please enter a valid email address");
              return;
            }
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    try {
      const res = await ApiService.Forgot(email); 
      toast.success("Reset link sent to your email");
      navigate(RoutesPath.otp, { state: { email } });
    } catch (err) {
      toast.error(err?.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <AuthLayout>
      <div className="px-4 sm:px-6 lg:px-8 w-full max-w-xl mx-auto">
        <h2 className="text-center font-semibold text-2xl sm:text-3xl">
          Forgot your password?
        </h2>
        <h4 className="text-center text-base sm:text-lg mt-2">
          Enter your email and we’ll send you a link to reset your password.
        </h4>

        <form onSubmit={handleSubmit} className="mt-8">
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email Id
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-400 text-white py-2 rounded-md hover:bg-blue-500 transition duration-300"
          >
            Continue
          </button>
        </form>

        <div className="text-blue-400 text-center pt-6">
          <Link to={RoutesPath.login}>Back to login</Link>
        </div>
      </div>
    </AuthLayout>
  );
}

export default Forgot;
