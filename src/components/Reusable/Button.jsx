// import React from "react";
// import { IoAdd } from "react-icons/io5";

// const Button = ({
//   children,
//   onClick,
//   className = "",
//   type = "button",
//   disabled = false,
// }) => (
//   <button
//     type={type}
//     onClick={onClick}
//     disabled={disabled}
//     className={`
//       flex items-center overflow-hidden rounded-md shadow-sm
//       ${disabled ? "opacity-60 cursor-not-allowed" : ""}
//       ${className}
//     `}
//   >
//     <span className="bg-[#1946B3] px-4 py-2 text-white font-semibold text-md">
//       {children}
//     </span>
//     <span className="bg-[#216CF3] px-3 py-3 text-white text-md font-bold flex items-center justify-center rounded-r-md">
//       <IoAdd className="text-white text-md" />
//     </span>
//   </button>
// );

// export default Button;


import React from "react";
import { IoAdd } from "react-icons/io5";

const Button = ({
  children,
  onClick,
  className = "",
  type = "button",
  disabled = false,
}) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={`
      flex items-stretch rounded-md shadow-sm whitespace-nowrap
      ${disabled ? "opacity-60 cursor-not-allowed" : ""}
      ${className}
    `}
    style={{ maxWidth: "100%" }}
  >
    <span className="bg-[#1946B3] px-4 py-2 rounded-l-md text-white font-semibold text-sm md:text-md flex items-center">
      {children}
    </span>
    <span className="bg-[#216CF3] px-3 py-3 text-white text-sm md:text-md font-bold flex items-center justify-center rounded-r-md">
      <IoAdd className="text-white text-md" />
    </span>
  </button>
);

export default Button;
