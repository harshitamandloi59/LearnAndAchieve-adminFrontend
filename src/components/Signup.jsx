// import axios from "axios";
// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import AuthLayout from "./Layouts/Authlayout";

// function Signup() {
//   const [username, setUsername] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();
//   const handleSignup = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post(
//         `http://localhost:5000/api/signup`,
//         {
//           username: username,
//           email: email,
//           password: password,
//         },
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );
//       if (response.status === 200) {
//         toast.success("signup successful");
//         navigate("/");
//       } else {
//         confirm("Signup failed: " + (errorData.message || "Unknown error"));
//       }
//     } catch (error) {
//       console.error("Error during signup:", error);
//       confirm("An error occurred. Please try again.");
//     }
//   };
//   return (
//     <AuthLayout>
//       <div>
//         <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-lg shadow-lg">
//           <h3 className="text-xl font-semibold text-center mb-6">
//             Create Account
//           </h3>
//           <form id="signupForm" className="space-y-5" onSubmit={handleSignup}>
//             <div>
//               <label
//                 htmlFor="username"
//                 className="block mb-1 text-gray-700 font-medium"
//               >
//                 Username
//               </label>
//               <input
//                 type="text"
//                 id="username"
//                 name="username"
//                 placeholder="Enter your username"
//                 onChange={(e) => setUsername(e.target.value)}
//                 required
//                 className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
//               />
//             </div>

//             <div>
//               <label
//                 htmlFor="email"
//                 className="block mb-1 text-gray-700 font-medium"
//               >
//                 Email
//               </label>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 placeholder="Enter your email"
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//                 className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
//               />
//             </div>

//             <div>
//               <label
//                 htmlFor="password"
//                 className="block mb-1 text-gray-700 font-medium"
//               >
//                 Password
//               </label>
//               <div className="relative">
//                 <input
//                   type="password"
//                   id="password"
//                   name="password"
//                   placeholder="Create a password"
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                   className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
//                 />
//                 <i
//                   className="fa-solid fa-eye absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
//                   id="togglePassword"
//                 ></i>
//               </div>
//             </div>

//             <button
//               type="submit"
//               id="signupBtn"
//               className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-md transition duration-300"
//             >
//               Sign Up
//             </button>
//           </form>

//           <div className="text-center mt-4">
//             <p className="text-sm text-gray-600">
//               Already have an account?{" "}
//               <Link to="/" className="text-orange-500 hover:underline">
//                 Login here
//               </Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </AuthLayout>
//   );
// }

// export default Signup;

import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthLayout from "./Layouts/Authlayout";
import * as Yup from "yup";
import ValidationRegex from "../Utils/Validation";
const validationSchema=Yup.object({
  username:ValidationRegex.username,
  email:ValidationRegex.email,
  password:ValidationRegex.password,
})
function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error,setError]=useState({})
  const navigate = useNavigate();
  const handleSignup = async (e) => {
    e.preventDefault();
    // // Email & password regex
    //     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    //     const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/; // Min 6 chars, 1 letter, 1 number
    
    //     // Validate email
    //     if (!emailRegex.test(email)) {
    //       toast.error("Please enter a valid email address");
    //       return;
    //     }
    
    //     // Validate password
    //     if (!passwordRegex.test(password)) {
    //       toast.error(
    //         "Password must be at least 6 characters long and contain at least one letter and one number"
    //       );
    //       return;
    //     }
    const values={username,email,password}
    try {
      await validationSchema.validate(values,{abortEarly:false});
      setError({});
      const response = await axios.post(
        `http://localhost:5000/api/signup`,
        {
          username: username,
          email: email,
          password: password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.status === 200) {
        toast.success("signup successful");
        navigate("/");
      } else {
        confirm("Signup failed: " + (errorData.message || "Unknown error"));
      }
    } catch (err) {
      console.error("Error during signup:", error);
      if (err.name === "ValidationError") {
        const newErrors = {};
        err.inner.forEach((error) => {
          newErrors[error.path] = error.message;
        });
        setError(newErrors);
      } else {
        console.error("Signup Error:", err);
        setError({ general: "Signup failed. Please try again." });
      }
    }
  };
  return (
    <AuthLayout>
      <div>
        <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold text-center mb-6">
            Create Account
          </h3>
          <form id="signupForm" className="space-y-5" onSubmit={handleSignup}>
            <div>
              <label
                htmlFor="username"
                className="block mb-1 text-gray-700 font-medium"
              >
                Username
              </label>
              <input
                type="text"
                id="username"
                name="username"
                placeholder="Enter your username"
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {error.username && (
                <p className="mt-1 text-sm text-red-500 ">{error.username}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="text"
                className="block mb-1 text-gray-700 font-medium"
              >
                Email
              </label>
              <input
                type="text"
                id="email"
                name="email"
                placeholder="Enter your email"
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {error.email && (
                <p className="mt-1 text-sm text-red-500 ">{error.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block mb-1 text-gray-700 font-medium"
              >
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Create a password"
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <i
                  className="fa-solid fa-eye absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer"
                  id="togglePassword"
                ></i>
              </div>
              {error.password && (
                <p className="mt-1 text-sm text-red-500 ">{error.password}</p>
              )}
            </div>

            <button
              type="submit"
              id="signupBtn"
              className="w-full bg-blue-400 hover:bg-blue-500 text-white font-semibold py-2 rounded-md transition duration-300"
            >
              Sign Up
            </button>
          </form>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link to="/" className="text-blue-500 hover:underline">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}

export default Signup;

