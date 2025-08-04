// const Loading=()=>{
//     <div className="text-center py-10">
//       <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
//       <p className="mt-2 text-sm text-gray-600">Loading...</p>
//     </div>;
// }

import React from "react";

const LoadingSpinner = ({
  text = "Loading...",
  fullPage = false,
  size = "6",
}) => {
  return (
    <div
      className={`${
        fullPage ? "min-h-screen flex flex-col justify-center" : ""
      } text-center py-10`}
    >
      <div
        className={`w-${size} h-${size} border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto`}
      />
      <p className="mt-2 text-sm text-gray-600">{text}</p>
    </div>
  );
};

export default LoadingSpinner;
