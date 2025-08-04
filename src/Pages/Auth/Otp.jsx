// // import React from "react";
// // import { useState } from "react";
// // import AuthLayout from "./Layouts/Authlayout";
// // import { useLocation, useNavigate } from "react-router-dom";
// // import axios from "axios";
// // import { toast } from "react-toastify";

// // function Otp() {
// //   const [otp, setOtp] = useState("");
// //   const navigate = useNavigate();
// //   // const { state } = useLocation();
// //   const location = useLocation();
// //   const email = location.state?.email;
// //   const otpVerify = async (e) => {
// //     e.preventDefault();
// //     try {
// //       const response = await axios.post(
// //         `http://localhost:5000/api/verifyOtp/${email}`,
// //         { otp }
// //       );

// //       if (response.status === 200) {
// //         toast.success("otp verified successful", { autoClose: 2000 });
// //         navigate("/reset", { state: { email } });
// //       }
// //     } catch (error) {
// //       console.error(error);
// //       toast.error(error.response?.data?.error || "Something went wrong");
// //     }
// //   };

// //   return (
// //     <AuthLayout>
// //       <div>
// //         <h2 className="text-center font-semibold text-2xl sm:text-3xl">
// //           OTP Verification
// //         </h2>
// //         <h4 className="text-center text-base sm:text-lg mt-2">
// //           Please provide your OTP verification
// //         </h4>
// //         <div className="w-[260px] mx-auto pt-5">
// //           <div className="flex justify-between gap-2 mb-6">
// //             {Array.from({ length: 6 }).map((_, index) => (
// //               <input
// //                 key={index}
// //                 maxLength="1"
// //                 className="w-10 h-10 text-center border border-gray-500 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
// //                 value={otp?.[index] || ""}
// //                 onChange={(e) => {
// //                   const newOtp = [...(otp || ["", "", "", "", "", ""])];
// //                   newOtp[index] = e.target.value;
// //                   setOtp(newOtp.join(""));
// //                 }}
// //               />
// //             ))}
// //           </div>
// //           <button
// //             type="submit"
// //             className="w-full bg-blue-400 text-white py-2 rounded-md hover:bg-blue-500 transition duration-300"
// //             onClick={otpVerify}
// //           >
// //             Continue
// //           </button>
// //         </div>
// //       </div>
// //     </AuthLayout>
// //   );
// // }
// // export default Otp;

// import React, { useState, useRef, useEffect } from "react";
// import AuthLayout from "./Layouts/Authlayout";
// import { useLocation, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-toastify";

// function Otp() {
//   const [otp, setOtp] = useState("");
//   const inputRef = useRef([]);
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [seconds, setSeconds] = useState(60);
//   const [minutes, setMinutes] = useState(1);
//   const email = location.state?.email;
//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (seconds > 0) {
//         setSeconds((prevSeconds) => prevSeconds - 1);
//       }
//       if (seconds === 0) {
//         if (minutes === 0) {
//           clearInterval(interval);
//         } else {
//           setSeconds(60);
//           setMinutes((prevMinutes) => prevMinutes - 1);
//         }
//       }
//     }, [seconds, minutes]);
//     const resendOtp=()=>{
//       setMinutes(1);
//       setSeconds(60

//       )
//     }
//   });
//   const otpVerify = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post(
//         `http://localhost:5000/api/verifyOtp/${email}`,
//         { otp }
//       );

//       if (response.status === 200) {
//         toast.success("otp verified successful", { autoClose: 2000 });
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

// export default Otp;

import React, { useState, useRef, useEffect } from "react";
import AuthLayout from "../../components/Layouts/Authlayout";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import RoutesPath from "../../Utils/RoutesPath";

function Otp() {
  const [otp, setOtp] = useState("");
  const inputRef = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();
  const [seconds, setSeconds] = useState(60);
  const email = location.state?.email;

  useEffect(() => {
    let timer;
    if (seconds > 0) {
      timer = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [seconds]);

  const resendOtp = async () => {
    try {
      await axios.patch(`http://localhost:5000/api/resendOtp/${email}`);
      setSeconds(60); // Reset timer
      toast.success("New OTP sent to your email");
    } catch (err) {
      toast.error("Failed to resend OTP");
    }
  };

  const otpVerify = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `http://localhost:5000/api/verifyOtp/${email}`,
        { otp }
      );

      if (response.status === 200) {
        toast.success("OTP verified successfully", { autoClose: 2000 });
        navigate(RoutesPath.reset, { state: { email } });
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.error || "Something went wrong");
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

          <div className="text-center text-gray-600 mb-3">
            {seconds > 0 ? (
              <span>Resend OTP in {seconds}s</span>
            ) : (
              <button
                onClick={resendOtp}
                className="text-blue-600 hover:underline"
              >
                Resend OTP
              </button>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-400 text-white py-2 rounded-md hover:bg-blue-500 transition duration-300"
            onClick={otpVerify}
          >
            Continue
          </button>
        </div>
      </div>
    </AuthLayout>
  );
}

export default Otp;
