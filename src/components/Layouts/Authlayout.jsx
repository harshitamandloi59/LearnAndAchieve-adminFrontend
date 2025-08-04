import React from "react";
import images from "../../assets/images/man.jpeg";
import "../../assets/styles/style.css";

const AuthLayout = ({ children }) => {
  return (
    <div className="h-screen  items-center justify-center bg-gray-50 overflow-hidden">
      <div className="flex w-full max-w-full h-full shadow-lg rounded-2xl overflow-hidden bg-white">
        <div className="hidden md:flex flex-col justify-center items-center bg-blue-100 w-1/2 h-full">
          <div className="px-6">
            <h2 className="text-2xl font-bold text-center mb-4 text-gray-700">
              A learner's doorway to infinite growth
            </h2>
            <img
              src={images}
              alt="Login visual"
              className="w-full rounded-lg shadow"
            />
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 flex items-center justify-center h-full">
          <div className="w-full max-w-md px-6">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
