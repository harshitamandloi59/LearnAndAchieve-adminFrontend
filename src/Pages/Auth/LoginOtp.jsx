// import React, { useState, useRef, useEffect } from "react";
// import AuthLayout from "./Layouts/Authlayout";
// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-toastify";

// function LoginOtp() {
//   const [otp, setOtp] = useState("");
//   const inputRef = useRef([]);
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [seconds, setSeconds] = useState(60);
//   const email = location.state?.email;

//   useEffect(() => {
//     let timer;
//     if (seconds > 0) {
//       timer = setInterval(() => {
//         setSeconds((prev) => prev - 1);
//       }, 1000);
//     }
//     return () => clearInterval(timer);
//   }, [seconds]);

//   const resendOtp = async () => {
//     try {
//       await axios.patch(`http://localhost:5000/api/resendOtp/${email}`);
//       setSeconds(60); // Reset timer
//       toast.success("New OTP sent to your email");
//     } catch (err) {
//       toast.error("Failed to resend OTP");
//     }
//   };

//   const otpVerify = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post(
//         `http://localhost:5000/api/verifyOtp/${email}`,
//         { otp }
//       );

//       if (response.status === 200) {
//         toast.success("OTP verified successfully", { autoClose: 2000 });
//         navigate("/reset", { state: { email } });
//       }
//     } catch (error) {
//       console.error(error);
//       toast.error(error.response?.data?.error || "Something went wrong");
//     }
//   };

//   return (
//     <AuthLayout>
//       <div>
//         <h2 className="text-center font-semibold text-2xl sm:text-3xl">
//           OTP Verification
//         </h2>
//         <h4 className="text-center text-base sm:text-lg mt-2">
//           Please provide your OTP verification
//         </h4>
//         <div className="w-[260px] mx-auto pt-5">
//           <div className="flex justify-between gap-2 mb-6">
//             {Array.from({ length: 6 }).map((_, index) => (
//               <input
//                 key={index}
//                 maxLength="1"
//                 ref={(el) => (inputRef.current[index] = el)}
//                 className="w-10 h-10 text-center border border-gray-500 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//                 value={otp?.[index] || ""}
//                 onChange={(e) => {
//                   const val = e.target.value;
//                   const newOtp = [...(otp || ["", "", "", "", "", ""])];
//                   newOtp[index] = val;
//                   setOtp(newOtp.join(""));

//                   if (val && index < 5) {
//                     inputRef.current[index + 1]?.focus();
//                   }
//                 }}
//               />
//             ))}
//           </div>

//           <div className="text-center text-gray-600 mb-3">
//             {seconds > 0 ? (
//               <span>Resend OTP in {seconds}s</span>
//             ) : (
//               <button
//                 onClick={resendOtp}
//                 className="text-blue-600 hover:underline"
//               >
//                 Resend OTP
//               </button>
//             )}
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-blue-400 text-white py-2 rounded-md hover:bg-blue-500 transition duration-300"
//             onClick={otpVerify}
//           >
//             Continue
//           </button>
//         </div>
//       </div>
//     </AuthLayout>
//   );
// }

// export default LoginOtp;
// ===============================================================

import React, { useState, useRef } from "react";
import AuthLayout from "../../components/Layouts/Authlayout";
import { useLocation, useNavigate } from "react-router-dom";
import SessionManager from "../../components/Utils/Session";
import axios from "axios";
import { toast } from "react-toastify";
import { useContext } from "react";
import { AuthContext } from "../../Context/authContext";
import ApiService from "../../Services/ApiService";
import RoutesPath from "../../Utils/RoutesPath";
function LoginOtp() {
  const [otp, setOtp] = useState("");
  const inputRef = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();
  const oldToken = location.state.token;
  console.log(location, "location");
  console.log(oldToken);
  const { setIsAuthenticated } = useContext(AuthContext);
  const otpVerify = async (e) => {
    e.preventDefault();

    if (!oldToken) {
      toast.error("Session expired. Please login again.");
      return navigate(RoutesPath.login);
    }

    try {
      const res = await ApiService.LoginOtp(otp, oldToken);
      const finalToken = res.data.token;

      SessionManager.shared.setSessionToken(finalToken); // ✅ only store final token
      setIsAuthenticated(true);

      toast.success("OTP verified successfully");
      navigate(RoutesPath.basic);
    } catch (err) {
      toast.error(err?.response?.data?.error || "Invalid OTP");
    }
  };

  return (
    <AuthLayout>
      <div>
        <h2 className="text-center font-semibold text-2xl sm:text-3xl">
          OTP Verification
        </h2>
        <h4 className="text-center text-base sm:text-lg mt-2">
          Please provide your OTP verification
        </h4>
        <div className="w-[260px] mx-auto pt-5">
          <form onSubmit={otpVerify}>
            <div className="flex justify-between gap-2 mb-6">
              {Array.from({ length: 6 }).map((_, index) => (
                <input
                  key={index}
                  maxLength="1"
                  ref={(el) => (inputRef.current[index] = el)}
                  className="w-10 h-10 text-center border border-gray-500 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={otp?.[index] || ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    const newOtp = [...(otp || ["", "", "", "", "", ""])];
                    newOtp[index] = val;
                    setOtp(newOtp.join(""));

                    if (val && index < 5) {
                      inputRef.current[index + 1]?.focus();
                    }
                  }}
                />
              ))}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-400 text-white py-2 rounded-md hover:bg-blue-500 transition duration-300"
            >
              Continue
            </button>
          </form>
        </div>
      </div>
    </AuthLayout>
  );
}

export default LoginOtp;
