// import React from "react";
// function ConfirmationModal({ icon, text, color = "red", onConfirm, onCancel }) {
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
//       {/* Modal Container */}
//       <div className="relative bg-white rounded-lg shadow-lg w-full max-w-sm text-center overflow-visible">
//         {/* Top Circle Icon */}
//         <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
//           <div
//             className={`bg-${color}-500 w-20 h-20 rounded-full flex items-center justify-center shadow-md`}
//           >
//             <div className="text-white text-3xl">{icon}</div>
//           </div>
//         </div>

//         {/* Modal Content with space for icon */}
//         <div className="pt-14 px-6 pb-6">
//           <p className="text-lg font-semibold text-gray-800 mb-6">{text}</p>

//           <div className="flex justify-center gap-4">
//             <button
//               onClick={onCancel}
//               className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded font-semibold"
//             >
//               No
//             </button>
//             <button
//               onClick={() => {
//                 console.log("Modal YES clicked ✅");
//                 onConfirm();
//               }}
//               className={`bg-${color}-500 hover:bg-${color}-600 text-white px-6 py-2 rounded font-semibold`}
//             >
//               Yes
//             </button>
//           </div>
//         </div>

//         {/* Bottom strip */}
//         <div className={`h-2 bg-${color}-500 rounded-b-lg`}></div>
//       </div>
//     </div>
//   );
// }

// export default ConfirmationModal;


// ConfirmationModal.jsx
import React from "react";

const colourMap = {
  red:    { bg: "bg-red-500",    hover: "hover:bg-red-600",    text: "text-red-600" },
  // blue:   { bg: "bg-blue-500",   hover: "hover:bg-blue-600",   text: "text-blue-600" },
  orange: { bg: "bg-orange-500", hover: "hover:bg-orange-600", text: "text-orange-600" },
  // add more if you need them
};

function ConfirmationModal({ icon, text, color = "red", onConfirm, onCancel }) {
  const c = colourMap[color] || colourMap.red;        // fallback to red

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="relative bg-white rounded-lg shadow-lg w-full max-w-sm text-center overflow-visible">
        {/* Top circle */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center shadow-md ${c.bg}`}>
            <div className="text-white text-3xl">{icon}</div>
          </div>
        </div>

        {/* Body */}
        <div className="pt-14 px-6 pb-6">
          <p className="text-lg font-semibold text-gray-800 mb-6">{text}</p>

          <div className="flex justify-center gap-4">
            <button
              onClick={onCancel}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded font-semibold"
            >
              No
            </button>

            <button
              onClick={() => {
                console.log("Modal YES clicked ✅");
                onConfirm && onConfirm();
              }}
              className={`${c.bg} ${c.hover} text-white px-6 py-2 rounded font-semibold`}
            >
              Yes
            </button>
          </div>
        </div>

        {/* Bottom strip */}
        <div className={`h-2 rounded-b-lg ${c.bg}`}></div>
      </div>
    </div>
  );
}

export default ConfirmationModal;
