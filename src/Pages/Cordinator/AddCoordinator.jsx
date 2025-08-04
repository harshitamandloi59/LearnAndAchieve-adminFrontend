// import React, { useState, useEffect } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import Mainlayout from "../../components/Layouts/Mainlayout";
// import RoutesPath from "../../Utils/RoutesPath";
// import ApiService from "../../Services/ApiService";
// import SessionManager from "../../components/Utils/Session";
// import ValidationRegex from "../../Utils/Validation";
// import { toast } from "react-toastify";
// import * as Yup from "yup";
// import Select from "react-select";

// export default function AddCoordinator() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const editData = location.state?.coordinator || null;
//   const isEditMode = !!editData;

//   const [name, setName] = useState(editData?.name || "");
//   const [emailId, setEmailId] = useState(editData?.emailId || "");
//   const [mobileNo, setMobileNo] = useState(editData?.mobileNo || "");
//   const [dob, setDob] = useState(editData?.dob || "");
//   const [qualification, setQualification] = useState(
//     editData?.qualification || ""
//   );
//   const [addressLine1, setAddressLine1] = useState(
//     editData?.addressLine1 || ""
//   );
//   const [addressLine2, setAddressLine2] = useState(
//     editData?.addressLine2 || ""
//   );
//   const [state, setState] = useState(editData?.state || "");
//   const [district, setDistrict] = useState(editData?.district || "");
//   const [taluka, setTaluka] = useState(editData?.taluka || "");
//   const [pincode, setPincode] = useState(editData?.pincode || "");

//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState({});

//   const validationSchema = Yup.object({
//     name: ValidationRegex.authorName,
//     email: ValidationRegex.email,
//     mobile: ValidationRegex.phone,
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const values = { name, email, mobile };
//     const payload = {
//       name,
//       emailId, // ✅ Fix here
//       mobileNo,
//       dob,
//       qualification,
//       addressLine1,
//       addressLine1,
//       state,
//       district,
//       taluka,
//       pincode,
//     };
//     if (isEditMode) payload._id = editData._id;

//     setSubmitting(true);
//     try {
//       await validationSchema.validate(values, { abortEarly: false });
//       setError({});
//       await ApiService.AddAndUpdateCoordinator(payload);
//       toast.success(isEditMode ? "Coordinator updated!" : "Coordinator added!");
//       navigate(RoutesPath.viewCoordinator);
//     } catch (err) {
//       if (err.name === "ValidationError") {
//         const newErrors = {};
//         err.inner.forEach((error) => {
//           newErrors[error.path] = error.message;
//         });
//         setError(newErrors);
//       } else {
//         toast.error(err.message || "Something went wrong!");

//         console.error("Submit error:", err);
//       }
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const qualificationOptions = [
//     { value: "Graduate", label: "Graduate" },
//     { value: "Post Graduate", label: "Post Graduate" },
//     { value: "PhD", label: "PhD" },
//   ];

//   const stateOptions = [
//     { value: "Maharashtra", label: "Maharashtra" },
//     { value: "Gujarat", label: "Gujarat" },
//     { value: "Rajasthan", label: "Rajasthan" },
//   ];

//   return (
//     <Mainlayout>
//       <div className="bg-gray-100 h-16 w-full ml-6 pr-12 flex items-center justify-between pt-2 font-bold text-lg">
//         COORDINATORS
//         <span className="font-medium text-sm">
//           <Link to={RoutesPath.login}>Dashboard</Link> &gt;{" "}
//           <Link
//             to={RoutesPath.AddAndUpdateCoordinator}
//             className="text-blue-800 hover:text-blue-700"
//           >
//             {isEditMode ? "Edit Coordinator" : "Add Coordinator"}
//           </Link>
//         </span>
//       </div>

//       <form
//         onSubmit={handleSubmit}
//         className="p-6 mx-6 bg-white rounded shadow-md max-w-full"
//       >
//         <h2 className="text-2xl font-semibold mb-6">
//           {isEditMode ? "Edit Coordinator" : "Add Coordinator"}
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block mb-1 font-medium">
//               Coordinator Name <span className="text-red-600">*</span>
//             </label>
//             <input
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="Coordinators Name"
//             />
//             {error.name && (
//               <p className="text-red-500 text-sm mt-1">{error.name}</p>
//             )}
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               Coordinator Email ID <span className="text-red-600">*</span>
//             </label>
//             <input
//               type="email"
//               value={emailId}
//               onChange={(e) => setEmailId(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="Enter your email"
//             />
//             {error.emailId && (
//               <p className="text-red-500 text-sm mt-1">{error.emailId}</p>
//             )}
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               Coordinator Mobile Number <span className="text-red-600">*</span>
//             </label>
//             <input
//               value={mobileNo}
//               onChange={(e) => setMobileNo(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="Mobile Number"
//             />
//             {error.mobileNo && (
//               <p className="text-red-500 text-sm mt-1">{error.mobileNo}</p>
//             )}
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               Date of Birth <span className="text-red-600">*</span>
//             </label>
//             <input
//               type="date"
//               value={dob}
//               onChange={(e) => setDob(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//             />
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               Qualification <span className="text-red-600">*</span>
//             </label>
//             <Select
//               options={qualificationOptions}
//               value={qualificationOptions.find(
//                 (opt) => opt.value === qualification
//               )}
//               onChange={(selected) => setQualification(selected?.value || "")}
//               placeholder="Select Qualification"
//               classNames={{
//                 control: () => "rounded-lg border border-gray-300",
//                 option: ({ isFocused, isSelected }) =>
//                   `cursor-pointer px-3 py-2 ${
//                     isSelected
//                       ? "!bg-gray-700 !text-white"
//                       : isFocused
//                       ? "!bg-gray-200"
//                       : "!bg-white"
//                   }`,
//               }}
//             />
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               Address Line 1 <span className="text-red-600">*</span>
//             </label>
//             <input
//               value={addressLine1}
//               onChange={(e) => setAddressLine1(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="Address Line 1"
//             />
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">Address Line 2</label>
//             <input
//               value={addressLine2}
//               onChange={(e) => setAddressLine2(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="Address Line 2"
//             />
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               State <span className="text-red-600">*</span>
//             </label>
//             <Select
//               options={stateOptions}
//               value={stateOptions.find((opt) => opt.value === state)}
//               onChange={(selected) => setState(selected?.value || "")}
//               placeholder="Select State"
//               classNames={{
//                 control: () => "rounded-lg border border-gray-300",
//                 option: ({ isFocused, isSelected }) =>
//                   `cursor-pointer px-3 py-2 ${
//                     isSelected
//                       ? "!bg-gray-700 !text-white"
//                       : isFocused
//                       ? "!bg-gray-200"
//                       : "!bg-white"
//                   }`,
//               }}
//             />
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               District <span className="text-red-600">*</span>
//             </label>
//             <input
//               value={district}
//               onChange={(e) => setDistrict(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="District"
//             />
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               Taluka <span className="text-red-600">*</span>
//             </label>
//             <input
//               value={taluka}
//               onChange={(e) => setTaluka(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="Taluka"
//             />
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               Pincode <span className="text-red-600">*</span>
//             </label>
//             <input
//               value={pincode}
//               onChange={(e) => setPincode(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="Pincode"
//             />
//           </div>
//           {isEditMode && (
//             <div>
//               <label className="block mb-1 font-medium">Coordinator Code</label>
//               <input
//                 value={editData?.uniqueCode || ""}
//                 readOnly
//                 className="w-full border px-3 py-2 rounded-lg border-gray-300 bg-gray-100 cursor-not-allowed"
//               />
//             </div>
//           )}
//         </div>

//         <div className="mt-8 flex justify-end gap-4">
//           <button
//             type="submit"
//             disabled={submitting}
//             className={`bg-blue-900 text-white font-semibold flex items-center rounded-md overflow-hidden ${
//               submitting ? "opacity-60" : ""
//             }`}
//           >
//             <span className="px-6 py-2 hover:bg-blue-950 flex items-center gap-2">
//               {submitting && (
//                 <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//               )}
//               {submitting ? "Saving..." : isEditMode ? "Update" : "Submit"}
//             </span>
//             <span className="bg-blue-700 hover:bg-blue-800 w-10 h-full flex items-center justify-center">
//               ✓
//             </span>
//           </button>
//         </div>
//       </form>
//     </Mainlayout>
//   );
// }
// =====================================================================
// import React, { useState, useEffect } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import Mainlayout from "../../components/Layouts/Mainlayout";
// import RoutesPath from "../../Utils/RoutesPath";
// import ApiService from "../../Services/ApiService";
// import SessionManager from "../../components/Utils/Session";
// import ValidationRegex from "../../Utils/Validation";
// import { toast } from "react-toastify";
// import * as Yup from "yup";
// import Select from "react-select";

// export default function AddCoordinator() {
  

//   const navigate = useNavigate();
//   const location = useLocation();
//   const editData = location.state?.editData || null;

//   console.log("🧪 editData =>", editData);
//   const isEditMode = !!editData;

//   const [name, setName] = useState("");
//   const [emailId, setEmailId] = useState("");
//   const [mobileNo, setMobileNo] = useState("");
//   const [dob, setDob] = useState("");
//   // Change these initial states:
//   const [qualification, setQualification] = useState("");

//   const [state, setState] = useState("")
  

//   const [addressLine1, setAddressLine1] = useState("");
//   const [addressLine2, setAddressLine2] = useState("");
//   // const [state, setState] = useState(editData?.state || "");
//   const [district, setDistrict] = useState("");
//   const [taluka, setTaluka] = useState("");
//   const [pincode, setPincode] = useState("");

//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState({});
// const qualificationOptions = [
//   { value: "Graduate", label: "Graduate" },
//   { value: "Post Graduate", label: "Post Graduate" },
//   { value: "12th", label: "12th" },
// ];

// const stateOptions = [
//   { value: "Maharashtra", label: "Maharashtra" },
//   { value: "Gujarat", label: "Gujarat" },
//   { value: "Rajasthan", label: "Rajasthan" },
// ];

//   const validationSchema = Yup.object({
//     name: ValidationRegex.coordinatorName,
//     email: ValidationRegex.email,
//     mobile: ValidationRegex.mobile,
//     dob: ValidationRegex.dob,
//     qualification: ValidationRegex.qualification,
//     addressLine1: ValidationRegex.addressLine1,
//     state: ValidationRegex.state,
//     district: ValidationRegex.dist,
//     taluka: ValidationRegex.taluka,
//     pincode: ValidationRegex.pincode,
//   });
  


//   // useEffect(() => {
//   //   if (isEditMode && editData) {
//   //     console.log("Edit data:", editData);
//   //     setName(editData.name || "");
//   //     setEmailId(editData.emailId || "");
//   //     setMobileNo(editData.mobileNo || "");
//   //     setDob(editData.dob || "");
//   //     setAddressLine1(editData.addressLine1 || "");
//   //     setAddressLine2(editData.addressLine2 || "");
//   //     setDistrict(editData.district || "");
//   //     setTaluka(editData.taluka || "");
//   //     setPincode(editData.pincode || "");

//   //     // 👇 Prefill using object form, like medium in AddTest
//   //     setQualification(
//   //       qualificationOptions.find(
//   //         (opt) => opt.value === editData.qualification
//   //       ) || ""
//   //     );
//   //     setState(stateOptions.find((opt) => opt.value === editData.state) || "");

//   //   }
//   // }, [isEditMode, editData]);


//   useEffect(() => {
//     if (isEditMode && editData) {
//       console.log("Edit data:", editData);
//       setName(editData.name || "");
//       setEmailId(editData.emailId || "");
//       setMobileNo(editData.mobileNo || "");
//       setDob(editData.dob || "");
//       setAddressLine1(editData.addressLine1 || "");
//       setAddressLine2(editData.addressLine2 || "");
//       setDistrict(editData.district || "");
//       setTaluka(editData.taluka || "");
//       setPincode(editData.pincode || "");

//       const matchedQualification = qualificationOptions.find(
//         (opt) => opt.value === editData.qualification
//       );
//       const matchedState = stateOptions.find(
//         (opt) => opt.value === editData.state
//       );

//       setQualification(matchedQualification || "");
//       setState(matchedState || "");

//       // 🟨 Debug Logs (important)
//       console.log("editData.qualification =>", editData.qualification);
//       console.log("matchedQualification =>", matchedQualification);
//       console.log("editData.state =>", editData.state);
//       console.log("matchedState =>", matchedState);
//     }
//   }, [isEditMode, editData]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
// console.log("✅ handleSubmit is working");
//     const values = {
//       name: name,
//       email: emailId,
//       mobile: mobileNo,
//       dob: dob,
//       qualification: qualification,
//       addressLine1: addressLine1,
//       state: state,
//       district: district,
//       taluka: taluka,
//       pincode: pincode,
//     };
//     const payload = {
//       name,
//       emailId, // ✅ Fix here
//       mobileNo,
//       dob,
//       qualification: qualification?.value || "",
//       state: state?.value || "",

//       addressLine1,
//       addressLine2,

//       district,
//       taluka,
//       pincode,
      
//     };
   
//     if (isEditMode) payload._id = editData._id;
//     console.log("Payload being sent:", payload);

//     setSubmitting(true);
//     try {
//       await validationSchema.validate(values, { abortEarly: false });
//       setError({});
//       await ApiService.AddAndUpdateCoordinator(payload);
//       toast.success(isEditMode ? "Coordinator updated!" : "Coordinator added!");
//       navigate(RoutesPath.viewCoordinator);
//     } catch (err) {
//       if (err.name === "ValidationError") {
//         const newErrors = {};
//         err.inner.forEach((error) => {
//           newErrors[error.path] = error.message;
//         });
//         setError(newErrors);
//       } else {
//         toast.error(err.message || "Something went wrong!");

//         console.error("Submit error:", err);
//       }
//     } finally {
//       setSubmitting(false);
//     }
//   };

  

//   return (
//     <Mainlayout>
//       <div className="bg-gray-100 h-16 w-full ml-6 pr-12 flex items-center justify-between pt-2 font-bold text-lg">
//         COORDINATORS
//         <span className="font-medium text-sm">
//           <Link to={RoutesPath.login}>Dashboard</Link> &gt;{" "}
//           <Link
//             to={RoutesPath.AddAndUpdateCoordinator}
//             className="text-blue-800 hover:text-blue-700"
//           >
//             {isEditMode ? "Edit Coordinator" : "Add Coordinator"}
//           </Link>
//         </span>
//       </div>

//       <form
//         onSubmit={handleSubmit}
//         className="p-6 mx-6 bg-white rounded shadow-md max-w-full"
//       >
//         <h2 className="text-2xl font-semibold mb-6">
//           {isEditMode ? "Edit Coordinator" : "Add Coordinator"}
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block mb-1 font-medium">
//               Coordinator Name <span className="text-red-600">*</span>
//             </label>
//             <input
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="Coordinators Name"
//             />
//             {error.name && (
//               <p className="text-red-500 text-sm mt-1">{error.name}</p>
//             )}
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               Coordinator Email ID <span className="text-red-600">*</span>
//             </label>
//             <input
//               type="email"
//               value={emailId}
//               onChange={(e) => setEmailId(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="Enter your email"
//             />
//             {error.email && (
//               <p className="text-red-500 text-sm mt-1">{error.email}</p>
//             )}
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               Coordinator Mobile Number <span className="text-red-600">*</span>
//             </label>
//             <input
//               value={mobileNo}
//               onChange={(e) => setMobileNo(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="Mobile Number"
//             />
//             {error.mobile && (
//               <p className="text-red-500 text-sm mt-1">{error.mobile}</p>
//             )}
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               Date of Birth <span className="text-red-600">*</span>
//             </label>
//             <input
//               type="date"
//               value={dob}
//               onChange={(e) => setDob(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//             />
//             {error.dob && (
//               <p className="text-red-500 text-sm mt-1">{error.dob}</p>
//             )}
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               Qualification <span className="text-red-600">*</span>
//             </label>
//             <Select
//               options={qualificationOptions}
//               value={qualification}
//               onChange={(selected) => setQualification(selected)}
//               placeholder="Select Qualification"
//               classNames={{
//                 control: () => "rounded-lg border border-gray-300",
//                 option: ({ isFocused, isSelected }) =>
//                   `cursor-pointer px-3 py-2 ${
//                     isSelected
//                       ? "!bg-gray-700 !text-white"
//                       : isFocused
//                       ? "!bg-gray-200"
//                       : "!bg-white"
//                   }`,
//               }}
//             />
//             {error.qualification && (
//               <p className="text-red-500 text-sm mt-1">{error.qualification}</p>
//             )}
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               Address Line 1 <span className="text-red-600">*</span>
//             </label>
//             <input
//               value={addressLine1}
//               onChange={(e) => setAddressLine1(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="Address Line 1"
//             />
//             {error.addressLine1 && (
//               <p className="text-red-500 text-sm mt-1">{error.addressLine1}</p>
//             )}
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">Address Line 2</label>
//             <input
//               value={addressLine2}
//               onChange={(e) => setAddressLine2(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="Address Line 2"
//             />
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               State <span className="text-red-600">*</span>
//             </label>
//             <Select
//               options={stateOptions}
//               value={state}
//               onChange={(selected) => setState(selected)}
//               placeholder="Select State"
//               classNames={{
//                 control: () => "rounded-lg border border-gray-300",
//                 option: ({ isFocused, isSelected }) =>
//                   `cursor-pointer px-3 py-2 ${
//                     isSelected
//                       ? "!bg-gray-700 !text-white"
//                       : isFocused
//                       ? "!bg-gray-200"
//                       : "!bg-white"
//                   }`,
//               }}
//             />
//             {error.state && (
//               <p className="text-red-500 text-sm mt-1">{error.state}</p>
//             )}
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               District <span className="text-red-600">*</span>
//             </label>
//             <input
//               value={district}
//               onChange={(e) => setDistrict(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="District"
//             />
//             {error.district && (
//               <p className="text-red-500 text-sm mt-1">{error.district}</p>
//             )}
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               Taluka <span className="text-red-600">*</span>
//             </label>
//             <input
//               value={taluka}
//               onChange={(e) => setTaluka(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="Taluka"
//             />
//             {error.taluka && (
//               <p className="text-red-500 text-sm mt-1">{error.taluka}</p>
//             )}
//           </div>

//           <div>
//             <label className="block mb-1 font-medium">
//               Pincode <span className="text-red-600">*</span>
//             </label>
//             <input
//               value={pincode}
//               onChange={(e) => setPincode(e.target.value)}
//               className="w-full border px-3 py-2 rounded-lg border-gray-300"
//               placeholder="Pincode"
//             />
//             {error.pincode && (
//               <p className="text-red-500 text-sm mt-1">{error.pincode}</p>
//             )}
//           </div>
//           {isEditMode && (
//             <div>
//               <label className="block mb-1 font-medium">Coordinator Code</label>
//               <input
//                 value={editData?.uniqueCode || ""}
//                 readOnly
//                 className="w-full border px-3 py-2 rounded-lg border-gray-300 bg-gray-100 cursor-not-allowed"
//               />
//             </div>
//           )}
//         </div>

//         <div className="mt-8 flex justify-end gap-4">
//           <button
//             type="submit"
//             disabled={submitting}
//             className={`bg-blue-900 text-white font-semibold flex items-center rounded-md overflow-hidden ${
//               submitting ? "opacity-60" : ""
//             }`}
//           >
//             <span className="px-6 py-2 hover:bg-blue-950 flex items-center gap-2">
//               {submitting && (
//                 <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//               )}
//               {submitting ? "Saving..." : isEditMode ? "Update" : "Submit"}
//             </span>
//             <span className="bg-blue-700 hover:bg-blue-800 w-10 h-full flex items-center justify-center">
//               ✓
//             </span>
//           </button>
//         </div>
//       </form>
//     </Mainlayout>
//   );
// }
// =======================================================================

import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Mainlayout from "../../components/Layouts/Mainlayout";
import RoutesPath from "../../Utils/RoutesPath";
import ApiService from "../../Services/ApiService";
import SessionManager from "../../components/Utils/Session";
import ValidationRegex from "../../Utils/Validation";
import { toast } from "react-toastify";
import * as Yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Select from "react-select";

export default function AddCoordinator() {
  const navigate = useNavigate();
  const location = useLocation();
  const editData = location.state?.editData || null;

  console.log("🧪 editData =>", editData);
  const isEditMode = !!editData;

  const [name, setName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [dob, setDob] = useState("");
  // Change these initial states:
  const [qualification, setQualification] = useState("");

  const [state, setState] = useState("");

  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  // const [state, setState] = useState(editData?.state || "");
  const [district, setDistrict] = useState("");
  const [taluka, setTaluka] = useState("");
  const [pincode, setPincode] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState({});
  const qualificationOptions = [
    { value: "Graduate", label: "Graduate" },
    { value: "Post Graduate", label: "Post Graduate" },
    { value: "12th", label: "12th" },
  ];

  const stateOptions = [
    { value: "Maharashtra", label: "Maharashtra" },
    { value: "Gujarat", label: "Gujarat" },
    { value: "Rajasthan", label: "Rajasthan" },
  ];

  const validationSchema = Yup.object({
    name: ValidationRegex.requiredField,
    emailId: ValidationRegex.requiredField,
    mobileNo: ValidationRegex.requiredField,
    dob: ValidationRegex.requiredField,
    qualification: ValidationRegex.requiredField,
    addressLine1: ValidationRegex.requiredField,
    state: ValidationRegex.requiredField,
    district: ValidationRegex.requiredField,
    taluka: ValidationRegex.requiredField,
    pincode: ValidationRegex.requiredField,
  });

  const {
    handleSubmit:onFormSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });


  // useEffect(() => {
  //   if (isEditMode && editData) {
  //     console.log("Edit data:", editData);
  //     setName(editData.name || "");
  //     setEmailId(editData.emailId || "");
  //     setMobileNo(editData.mobileNo || "");
  //     setDob(editData.dob || "");
  //     setAddressLine1(editData.addressLine1 || "");
  //     setAddressLine2(editData.addressLine2 || "");
  //     setDistrict(editData.district || "");
  //     setTaluka(editData.taluka || "");
  //     setPincode(editData.pincode || "");

  //     // 👇 Prefill using object form, like medium in AddTest
  //     setQualification(
  //       qualificationOptions.find(
  //         (opt) => opt.value === editData.qualification
  //       ) || ""
  //     );
  //     setState(stateOptions.find((opt) => opt.value === editData.state) || "");

  //   }
  // }, [isEditMode, editData]);

  useEffect(() => {
    if (isEditMode && editData) {
      console.log("Edit data:", editData);
      setName(editData.name || "");
      setEmailId(editData.emailId || "");
      setMobileNo(editData.mobileNo || "");
      setDob(editData.dob || "");
      setAddressLine1(editData.addressLine1 || "");
      setAddressLine2(editData.addressLine2 || "");
      setDistrict(editData.district || "");
      setTaluka(editData.taluka || "");
      setPincode(editData.pincode || "");

      const matchedQualification = qualificationOptions.find(
        (opt) => opt.value === editData.qualification
      );
      const matchedState = stateOptions.find(
        (opt) => opt.value === editData.state
      );

      setQualification(matchedQualification || "");
      setState(matchedState || "");

      // 🟨 Debug Logs (important)
      console.log("editData.qualification =>", editData.qualification);
      console.log("matchedQualification =>", matchedQualification);
      console.log("editData.state =>", editData.state);
      console.log("matchedState =>", matchedState);
    }
  }, [isEditMode, editData]);

   const handleSubmit = async () => {
     const payload = {
       name,
       emailId,
       mobileNo,
       dob,
       qualification: qualification?.value || "",
       state: state?.value || "",
       addressLine1,
       addressLine2,
       district,
       taluka,
       pincode,
     };

     if (isEditMode) payload._id = editData._id;

     setSubmitting(true);
     try {
       await validationSchema.validate(payload, { abortEarly: false });
       setError({});
       await ApiService.AddAndUpdateCoordinator(payload);
       toast.success(
         isEditMode ? "Coordinator updated!" : "Coordinator added!"
       );
       navigate(RoutesPath.viewCoordinator);
     } catch (err) {
       if (err.name === "ValidationError") {
         const newErrors = {};
         err.inner.forEach((error) => {
           newErrors[error.path] = error.message;
         });
         setError(newErrors);
       } else {
         toast.error(err.message || "Something went wrong!");
         console.error("Submit error:", err);
       }
     } finally {
       setSubmitting(false);
     }
   };

  return (
    <Mainlayout>
      <div className="bg-gray-100 h-16 w-full ml-6 pr-12 flex items-center justify-between pt-2 font-bold text-lg">
        COORDINATORS
        <span className="font-medium text-sm">
          <Link to={RoutesPath.login}>Dashboard</Link> &gt;{" "}
          <Link
            to={RoutesPath.AddAndUpdateCoordinator}
            className="text-blue-800 hover:text-blue-700"
          >
            {isEditMode ? "Edit Coordinator" : "Add Coordinator"}
          </Link>
        </span>
      </div>

      <form
        onSubmit={onFormSubmit(handleSubmit)}
        className="p-6 mx-6 bg-white rounded shadow-md max-w-full"
      >
        <h2 className="text-2xl font-semibold mb-6">
          {isEditMode ? "Edit Coordinator" : "Add Coordinator"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 font-medium">
              Coordinator Name <span className="text-red-600">*</span>
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border px-3 py-2 rounded-lg border-gray-300"
              placeholder="Coordinators Name"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Coordinator Email ID <span className="text-red-600">*</span>
            </label>
            <input
              type="email"
              value={emailId}
              onChange={(e) => setEmailId(e.target.value)}
              className="w-full border px-3 py-2 rounded-lg border-gray-300"
              placeholder="Enter your email"
            />
            {errors.emailId && (
              <p className="text-red-500 text-sm mt-1">
                {errors.emailId.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Coordinator Mobile Number <span className="text-red-600">*</span>
            </label>
            <input
              value={mobileNo}
              onChange={(e) => setMobileNo(e.target.value)}
              className="w-full border px-3 py-2 rounded-lg border-gray-300"
              placeholder="Mobile Number"
            />
            {errors.mobileNo && (
              <p className="text-red-500 text-sm mt-1">
                {errors.mobileNo.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Date of Birth <span className="text-red-600">*</span>
            </label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full border px-3 py-2 rounded-lg border-gray-300"
            />
            {errors.dob && (
              <p className="text-red-500 text-sm mt-1">{errors.dob.message}</p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Qualification <span className="text-red-600">*</span>
            </label>
            <Select
              options={qualificationOptions}
              value={qualification}
              onChange={(selected) => setQualification(selected)}
              placeholder="Select Qualification"
              classNames={{
                control: () => "rounded-lg border border-gray-300",
                option: ({ isFocused, isSelected }) =>
                  `cursor-pointer px-3 py-2 ${
                    isSelected
                      ? "!bg-gray-700 !text-white"
                      : isFocused
                      ? "!bg-gray-200"
                      : "!bg-white"
                  }`,
              }}
            />
            {errors.qualification && (
              <p className="text-red-500 text-sm mt-1">
                {errors.qualification.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Address Line 1 <span className="text-red-600">*</span>
            </label>
            <input
              value={addressLine1}
              onChange={(e) => setAddressLine1(e.target.value)}
              className="w-full border px-3 py-2 rounded-lg border-gray-300"
              placeholder="Address Line 1"
            />
            {errors.addressLine1 && (
              <p className="text-red-500 text-sm mt-1">
                {errors.addressLine1.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">Address Line 2</label>
            <input
              value={addressLine2}
              onChange={(e) => setAddressLine2(e.target.value)}
              className="w-full border px-3 py-2 rounded-lg border-gray-300"
              placeholder="Address Line 2"
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              State <span className="text-red-600">*</span>
            </label>
            <Select
              options={stateOptions}
              value={state}
              onChange={(selected) => setState(selected)}
              placeholder="Select State"
              classNames={{
                control: () => "rounded-lg border border-gray-300",
                option: ({ isFocused, isSelected }) =>
                  `cursor-pointer px-3 py-2 ${
                    isSelected
                      ? "!bg-gray-700 !text-white"
                      : isFocused
                      ? "!bg-gray-200"
                      : "!bg-white"
                  }`,
              }}
            />
            {errors.state && (
              <p className="text-red-500 text-sm mt-1">
                {errors.state.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">
              District <span className="text-red-600">*</span>
            </label>
            <input
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full border px-3 py-2 rounded-lg border-gray-300"
              placeholder="District"
            />
            {errors.district && (
              <p className="text-red-500 text-sm mt-1">
                {errors.district.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Taluka <span className="text-red-600">*</span>
            </label>
            <input
              value={taluka}
              onChange={(e) => setTaluka(e.target.value)}
              className="w-full border px-3 py-2 rounded-lg border-gray-300"
              placeholder="Taluka"
            />
            {errors.taluka && (
              <p className="text-red-500 text-sm mt-1">
                {errors.taluka.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Pincode <span className="text-red-600">*</span>
            </label>
            <input
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              className="w-full border px-3 py-2 rounded-lg border-gray-300"
              placeholder="Pincode"
            />
            {errors.pincode && (
              <p className="text-red-500 text-sm mt-1">
                {errors.pincode.message}
              </p>
            )}
          </div>
          {isEditMode && (
            <div>
              <label className="block mb-1 font-medium">Coordinator Code</label>
              <input
                value={editData?.uniqueCode || ""}
                readOnly
                className="w-full border px-3 py-2 rounded-lg border-gray-300 bg-gray-100 cursor-not-allowed"
              />
            </div>
          )}
        </div>

        <div className="mt-8 flex justify-end gap-4">
          <button
            type="submit"
            disabled={submitting}
            className={`bg-blue-900 text-white font-semibold flex items-center rounded-md overflow-hidden ${
              submitting ? "opacity-60" : ""
            }`}
          >
            <span className="px-6 py-2 hover:bg-blue-950 flex items-center gap-2">
              {submitting && (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              )}
              {submitting ? "Saving..." : isEditMode ? "Update" : "Submit"}
            </span>
            <span className="bg-blue-700 hover:bg-blue-800 w-10 h-full flex items-center justify-center">
              ✓
            </span>
          </button>
        </div>
      </form>
    </Mainlayout>
  );
}