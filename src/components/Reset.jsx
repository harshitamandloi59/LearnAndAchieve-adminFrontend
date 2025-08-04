// import React, { useState } from "react";
// import AuthLayout from "./Layouts/Authlayout";
// import { Link, useLocation } from "react-router-dom";
// import axios from "axios";

// function Reset() {
//   const [password, setPassword] = useState();
//   const { state } = useLocation();
//   const resetPassword = (e) => {
//     e.preventDefault();
//     try {
//       const response = axios.post(
//         `http://localhost:5000/api/resetPassword/${state.email}`,
//         { password: password }
//       );
//       if (response.status === 200) {
//         toast.success("password change successful", { autoClose: 2000 });
//         navigate("/");
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error(error.response?.data?.error || "Something went wrong");
//     }
//   };
//   return (
//     <AuthLayout>
//       <div className="px-4 sm:px-6 lg:px-8 w-full max-w-xl mx-auto">
//         <h2 className="text-center font-semibold text-2xl sm:text-3xl">
//           Reset Password
//         </h2>
//         <h4 className="text-center text-base sm:text-lg mt-2">
//           Enter a new password below to reset your password
//         </h4>

//         <form className="mt-8" onSubmit={resetPassword}>
//           <div className="mb-4">
//             <label htmlFor="email" className="block text-sm font-medium mb-2">
//               New Password
//             </label>
//             <input
//               type="password"
//               name="password"
//               placeholder="Enter your new password"
//               className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               required
//               onChange={(e) => setPassword(e.target.value)}
//             />
//           </div>
//           <div className="mb-4">
//             <label
//               htmlFor="password"
//               className="block text-sm font-medium mb-2"
//             >
//               Confirm New Password
//             </label>
//             <input
//               type="password"
//               name="password"
//               placeholder="Confirm your new password"
//               className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               required
//               onChange={(e) => setPassword(e.target.value)}
//             />
//           </div>
//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300"
//           >
//             Continue
//           </button>
//         </form>

//         <div className="text-blue-400 text-center pt-6">
//           <Link to="/">Back to login</Link>
//         </div>
//       </div>
//     </AuthLayout>
//   );
// }

// export default Reset;

import React, { useState } from "react";
import AuthLayout from "./Layouts/Authlayout";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify"; // Make sure to install and import react-toastify

function Reset() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;
  const resetPassword = async (e) => {
    e.preventDefault();
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/; // Min 6 chars, 1 letter, 1 number
    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must be at least 6 characters long and contain at least one letter and one number"
      );
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      const response = await axios.patch(
        `http://localhost:5000/api/resetPassword/${email}`,
        { password: password }
      );

      if (response.status === 200) {
        toast.success("Password changed successfully", { autoClose: 2000 });
        navigate("/");
      } else {
        toast.warn("wrong successfully", { autoClose: 2000 });
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <AuthLayout>
      <div className="px-4 sm:px-6 lg:px-8 w-full max-w-xl mx-auto">
        <h2 className="text-center font-semibold text-2xl sm:text-3xl">
          Reset Password
        </h2>
        <h4 className="text-center text-base sm:text-lg mt-2">
          Enter a new password below to reset your password
        </h4>

        <form className="mt-8" onSubmit={resetPassword}>
          <div className="mb-4">
            <label
              htmlFor="newPassword"
              className="block text-sm font-medium mb-2"
            >
              New Password
            </label>
            <input
              type="password"
              name="newPassword"
              placeholder="Enter your new password"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium mb-2"
            >
              Confirm New Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your new password"
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              onChange={(e) => setConfirmPassword(e.target.value)}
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
          <Link to="/">Back to login</Link>
        </div>
      </div>
    </AuthLayout>
  );
}

export default Reset;
