// import React, { useContext, useEffect, useState } from "react";
// import axios from "axios";
// import { Link, useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import SessionManager from "./Utils/Session";
// import Cookies from "js-cookie";
// import AuthLayout from "./Layouts/Authlayout";
// import { AuthContext } from "./Context/authContext";

// function Login() {
//   const { user, isAuthenticated, setIsAuthenticated, setUser } =
//     useContext(AuthContext);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   let token = "";
//   const navigate = useNavigate();

//   const handleData = async () => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

//     if (!emailRegex.test(email)) {
//       toast.error("Please enter a valid email address");
//       return;
//     }

//     if (!passwordRegex.test(password)) {
//       toast.error(
//         "Password must be at least 6 characters long and contain at least one letter and one number"
//       );
//       return;
//     }

//     try {
//       const response = await axios.post(
//         `http://localhost:5000/api/login`,
//         { email, password },
//         { headers: { "Content-Type": "application/json" } }
//       );

//       if (response.status === 200) {
//         const { token } = response.data;

//         SessionManager.shared.setSessionToken(token);
//         toast.success("Login successful");

//         const userData = await SessionManager.shared.getData();

//         if (userData) {
//           setUser(userData);
//           setIsAuthenticated(true);
//           navigate("/basic"); // ✅ Redirect AFTER setting auth context
//         } else {
//           toast.error("Failed to fetch user data");
//         }
//       }
//     } catch (error) {
//       console.error("Login error:", error?.response || error);
//       toast.error(
//         "Login failed: " +
//           (error?.response?.data?.error || error.message || "Unknown error")
//       );
//     }
//   };

//   return (
//     <AuthLayout>
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md card-h">
//           <h3 className="text-2xl font-semibold text-center mb-6 pt-8">
//             Login
//           </h3>
//           <form>
//             <div className="mb-4">
//               <label htmlFor="email" className="block text-sm font-medium mb-1">
//                 Email address
//               </label>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 placeholder="Enter your email"
//                 className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//               />
//             </div>

//             <div className="mb-6">
//               <label
//                 htmlFor="password"
//                 className="block text-sm font-medium mb-1"
//               >
//                 Password
//               </label>
//               <input
//                 type="password"
//                 id="password"
//                 name="password"
//                 placeholder="Enter your password"
//                 className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//             </div>
//             <div className="text-blue-600 cursor-pointer text-sm pb-3 font-semibold">
//               <Link to="/forgot"> Forgot password?</Link>
//             </div>
//             <button
//               type="button"
//               onClick={handleData}
//               className="w-full bg-blue-400 text-white py-2 rounded-md hover:bg-blue-500 transition duration-300"
//             >
//               Login
//             </button>
//           </form>

//           <div className="text-center mt-4">
//             <p className="text-sm">
//               Don't have an account?{" "}
//               <Link to={"/s./Utils/Sessionignup"} className="text-blue-600 hover:underline">
//                 Sign up here
//               </Link>
//             </p>
//           </div>
//         </div>
//       </div>
//     </AuthLayout>
//   );
// }

// export default Login;
// ==============================================================================

import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthLayout from "../../components/Layouts/Authlayout";
import { AuthContext } from "../../Context/authContext";
import ApiService from "../../Services/ApiService";
import RoutesPath from "../../Utils/RoutesPath";

function Login() {
  const { user, isAuthenticated, setIsAuthenticated, setUser } =
    useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // 🧠 Function to handle login logic
  // const handleData = async () => {
  //   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  //   const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@]{6,}$/;

  //   if (!emailRegex.test(email)) {
  //     toast.error("Please enter a valid email address");
  //     return;
  //   }

  //   if (!passwordRegex.test(password)) {
  //     toast.error(
  //       "Password must be at least 6 characters long and contain at least one letter and one number"
  //     );
  //     return;
  //   }

  //   try {
  //     const response = await axios.post(
  //       `http://localhost:5000/api/admin/login`,
  //       { email, password },
  //       { headers: { "Content-Type": "application/json" } }
  //     );

  //     if (response.status === 200) {
  //       navigate("/loginOtp", { state: { email } }); // ✅ pass email in state
  //     }
  //   } catch (error) {
  //     console.error("Login error:", error?.response || error);
  //     toast.error(
  //       "Login failed: " +
  //         (error?.response?.data?.error || error.message || "Unknown error")
  //     );
  //   }
  // };

  const handleData = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@]{6,}$/;

    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (!passwordRegex.test(password)) {
      toast.error(
        "Password must be at least 6 characters long and contain at least one letter and one number"
      );
      return;
    }

    try {
      const response = await ApiService.AdminLogin(email,password)

      if (response.status === 200) {
        const token = response.data.token;
        console.log("tokennn:",token);
        
        console.log(response.data);
        toast.success("Login successful");

        navigate(RoutesPath.loginOtp, { state: { token } });
      }
    } catch (error) {
      console.error("Login error:", error?.response || error);
      toast.error(
        "Login failed: " +
          (error?.response?.data?.error || error.message || "Unknown error")
      );
    }
  };

  return (
    <AuthLayout>
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white shadow-lg rounded-xl p-8 w-full h-full max-w-md card-h">
          <h3 className="text-2xl font-semibold text-center mb-6 pt-8">
            Login
          </h3>
          <form>
            <div className="mb-4">
              <label htmlFor="email" className="block text-sm font-medium mb-1">
                Email address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="password"
                className="block text-sm font-medium mb-1"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Enter your password"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="text-blue-600 cursor-pointer text-sm pb-3 font-semibold">
              <Link to= {RoutesPath.forgot}> Forgot password?</Link>
            </div>
            <button
              type="button"
              onClick={handleData}
              className="w-full bg-blue-400 text-white py-2 rounded-md hover:bg-blue-500 transition duration-300"
            >
              Login
            </button>
          </form>

          <div className="text-center mt-4">
            <p className="text-sm">
              Don't have an account?{" "}
              <Link to={RoutesPath.signup} className="text-blue-600 hover:underline">
                Sign up here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}

export default Login;
