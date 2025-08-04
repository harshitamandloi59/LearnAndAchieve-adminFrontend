


// import React, { useState, useEffect } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import Select from "react-select";
// import { FaTrash } from "react-icons/fa";
// import Mainlayout from "../../components/Layouts/Mainlayout";
// import SessionManager from "../../components/Utils/Session";
// import ApiService from "../../Services/ApiService";
// import RoutesPath from "../../Utils/RoutesPath";
// import * as Yup from "yup";
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import ValidationRegex from "../../Utils/Validation";
// import LoadingSpinner from "../../components/Reusable/Loading";
// export default function AddTest() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const isEditMode = location.pathname.includes("edit-test");
//   const token = SessionManager.shared.getSessionToken();
//   const editData = location.state?.test || null;

//   const [error, setError] = useState({});
//   const [mockTestName, setMockTestName] = useState("");
//   const [medium, setMedium] = useState("");
//   const [classLevel, setClassLevel] = useState("");
//   const [duration, setDuration] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [classes, setClasses] = useState([]);
//   const [subjectOptions, setSubjectOptions] = useState([]);
//   const [subjects, setSubjects] = useState([{ subject: "", questions: "" }]);

//   const mediumOptions = [
//     { value: "English", label: "English" },
//     { value: "Hindi", label: "Hindi" },
//     { value: "Marathi", label: "Marathi" },
//     { value: "SemiEnglish", label: "SemiEnglish" },
//   ];

// const validationSchema = Yup.object({
//   mockTestName: ValidationRegex.requiredField,
//   selectMedium: ValidationRegex.requiredField,
//   selectClass: ValidationRegex.requiredField,
//   durationInMins: ValidationRegex.requiredField,
//   selectSubject: Yup.array()
//     .of(ValidationRegex.requiredField)
//     .min(1, "At least one subject required"),
//   subjectsQuestions: Yup.array().of(
//     Yup.number()
//       .required("Questions required for each subject")
//       .min(1, "Minimum 1 question required")
//   ),
//   totalNoOfQuestion: ValidationRegex.requiredField,
// });

//   const {
//     handleSubmit: onFormSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(validationSchema),
//   });
//   useEffect(() => {
//     if (!token) return;
//     const fetchClasses = async () => {
//       try {
//         setLoading(true);
//         const res = await ApiService.getAllClasses();
//         setClasses(Array.isArray(res.data?.data) ? res.data.data : []);
//       } catch (err) {
//         console.error("Failed to fetch classes:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchClasses();
//   }, [token]);

//   useEffect(() => {
//     if (!classLevel) {
//       setSubjectOptions([]);
//       return;
//     }

//     const fetchSubjects = async () => {
//       try {
//         setLoading(true);
//         const res = await ApiService.selectByClass(classLevel);
//         if (res.status === 200) {
//           setSubjectOptions(Array.isArray(res.data) ? res.data : []);
//         }
//       } catch (err) {
//         console.error("Failed to fetch subjects:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchSubjects();
//   }, [classLevel]);

//   useEffect(() => {
//     if (isEditMode && editData) {
//       setMockTestName(editData.mockTestName || "");
//       setMedium(editData.medium?.[0] || "");
//       setClassLevel(editData.class?.[0]?._id || "");
//       setDuration(editData.duration || "");
//       if (Array.isArray(editData.subjects)) {
//         const parsed = editData.subjects.map((sub) => ({
//           subject:
//             typeof sub.subject === "object" ? sub.subject._id : sub.subject,
//           questions: sub.questions || "",
//         }));
//         setSubjects(parsed);
//       }
//     }
//   }, [isEditMode, editData]);

//   const addMore = () => {
//     setSubjects([...subjects, { subject: "", questions: "" }]);
//   };

//   const removeRow = (index) => {
//     if (subjects.length > 1) {
//       setSubjects((prev) => prev.filter((_, i) => i !== index));
//     }
//   };

//   const handleInputChange = (index, key, value) => {
//     const updated = [...subjects];
//     updated[index][key] = value;
//     setSubjects(updated);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Calculate total questions
//     const calculatedTotalQuestions = subjects.reduce(
//       (sum, subject) => sum + Number(subject.questions || 0),
//       0
//     );

//     // const values = {
//     //   mockTestName,
//     //   selectMedium: medium,
//     //   selectClass: classLevel,
//     //   durationInMins: duration,
//     //   selectSubject: subjects.map((s) => s.subject),
//     //   subjectsQuestions: subjects.map((s) => s.questions),
//     //   totalNoOfQuestion: calculatedTotalQuestions,
//     // };

//     const data = {
//       mockTestName,
//       medium: [medium],
//       class: [classLevel],
//       duration: Number(duration),
//       totalQuestions: calculatedTotalQuestions,
//       subjects: subjects.map((s) => ({
//         subject: s.subject,
//         questions: Number(s.questions),
//       })),
//     };

//     if (isEditMode && editData?._id) {
//       data.id = editData._id;
//     }

//     setSubmitting(true);
//     try {
//       await validationSchema.validate(data, { abortEarly: false });
//       setError({});
//       await ApiService.AddMockTest(data, token);
//       alert(isEditMode ? "Mock Test Updated!" : "Mock Test Created!");
//       navigate(RoutesPath.viewTest);
//     } catch (err) {
//       if (err.name === "ValidationError") {
//         const newErrors = {};
//         err.inner.forEach((error) => {
//           // Handle array fields differently
//           if (error.path.includes("selectSubject[")) {
//             const index = error.path.match(/\[(\d+)\]/)[1];
//             newErrors[`selectSubject-${index}`] = error.message;
//           } else if (error.path.includes("subjectsQuestions[")) {
//             const index = error.path.match(/\[(\d+)\]/)[1];
//             newErrors[`questions-${index}`] = error.message;
//           } else {
//             newErrors[error.path] = error.message;
//           }
//         });
//         setError(newErrors);
//       } else {
//         console.error("Error:", err);
//         setError({ general: "Something went wrong. Please try again." });
//       }
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const classOptions = classes.map((cls) => ({
//     value: cls._id,
//     label: cls.class,
//   }));

//   const subjectSelectOptions = subjectOptions.map((sub) => ({
//     value: sub._id,
//     label: sub.subject,
//   }));

//   const selectedSubjects = subjects.map((s) => s.subject);

//   return (
//     <Mainlayout>
//       <div className="bg-gray-100 h-16 w-full ml-6 pr-12 flex items-center justify-between pt-2 font-bold text-lg">
//         MOCK TEST
//         <span className="font-medium text-sm">
//           <Link to={RoutesPath.login}>Dashboard</Link> &gt;{" "}
//           <Link
//             to={RoutesPath.mockTest}
//             className="text-blue-800 hover:text-blue-700"
//           >
//             Mock Test
//           </Link>
//         </span>
//       </div>

//       {loading ? (
//         <LoadingSpinner text="Loading form data..." />
//       ) : (
//         <form
//           onSubmit={onFormSubmit(handleSubmit)}
//           className="p-6 mx-6 bg-white rounded shadow-md max-w-full"
//         >
//           <h2 className="text-2xl font-semibold mb-6">
//             {isEditMode ? "Update Mock Test" : "Create Mock Test"}
//           </h2>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block mb-1 font-medium text-gray-700">
//                 Mock Test Name<span className="text-red-600">*</span>
//               </label>
//               <input
//                 className="w-full border px-3 py-2 rounded-lg border-gray-300"
//                 placeholder="Enter Mock Test"
//                 value={mockTestName}
//                 onChange={(e) => setMockTestName(e.target.value)}
//               />
//               {errors.mockTestName && (
//                 <p className="mt-1 text-sm text-red-500">
//                   {errors.mockTestName.message}
//                 </p>
//               )}
//             </div>
//             <div>
//               <label className="block mb-1 font-medium">
//                 Select Medium<span className="text-red-600">*</span>
//               </label>
//               <Select
//                 options={mediumOptions}
//                 value={mediumOptions.find((opt) => opt.value === medium)}
//                 onChange={(selected) => setMedium(selected?.value || "")}
//                 placeholder="Select Medium"
//                 classNames={{
//                   control: () => "rounded-lg border border-gray-300",
//                   option: ({ isFocused, isSelected }) =>
//                     `cursor-pointer px-3 py-2 ${
//                       isSelected
//                         ? "!bg-gray-700 !text-white"
//                         : isFocused
//                         ? "!bg-gray-200"
//                         : "!bg-white"
//                     }`,
//                 }}
//               />
//               {errors.selectMedium && (
//                 <p className="mt-1 text-sm text-red-500">
//                   {errors.selectMedium.message}
//                 </p>
//               )}
//             </div>
//             <div>
//               <label className="block mb-1 font-medium">
//                 Select Class<span className="text-red-600">*</span>
//               </label>
//               <Select
//                 options={classOptions}
//                 value={classOptions.find((opt) => opt.value === classLevel)}
//                 onChange={(selected) => setClassLevel(selected?.value || "")}
//                 placeholder="Select Class"
//                 classNames={{
//                   control: () => "rounded-lg border border-gray-300",
//                   option: ({ isFocused, isSelected }) =>
//                     `cursor-pointer px-3 py-2 ${
//                       isSelected
//                         ? "!bg-gray-700 !text-white"
//                         : isFocused
//                         ? "!bg-gray-200"
//                         : "!bg-white"
//                     }`,
//                 }}
//               />
//               {errors.selectClass && (
//                 <p className="mt-1 text-sm text-red-500">
//                   {errors.selectClass.message}
//                 </p>
//               )}
//             </div>
//             <div>
//               <label className="block mb-1 font-medium text-gray-700">
//                 Duration in Mins<span className="text-red-600">*</span>
//               </label>
//               <input
//                 type="number"
//                 min="30"
//                 className="w-full border px-3 py-2 rounded-lg border-gray-300"
//                 value={duration}
//                 placeholder="Enter Duration in Mins"
//                 onChange={(e) => setDuration(e.target.value)}
//               />
//               {errors.durationInMins && (
//                 <p className="mt-1 text-sm text-red-500">
//                   {errors.durationInMins.message}
//                 </p>
//               )}
//             </div>
//           </div>

//           <div className="bg-blue-50 border-l-2 border-blue-700 p-6 mt-6 rounded-lg">
//             {subjects.map((item, index) => (
//               <div
//                 key={index}
//                 className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4"
//               >
//                 <div>
//                   <label className="block mb-1 font-medium text-blue-700">
//                     Select Subject<span className="text-red-600">*</span>
//                   </label>
//                   <Select
//                     options={subjectSelectOptions.filter(
//                       (s) =>
//                         !selectedSubjects.includes(s.value) ||
//                         s.value === item.subject
//                     )}
//                     value={subjectSelectOptions.find(
//                       (opt) => opt.value === item.subject
//                     )}
//                     onChange={(selected) =>
//                       handleInputChange(index, "subject", selected?.value || "")
//                     }
//                     placeholder="Select Subject"
//                     classNames={{
//                       control: () => "rounded-lg border border-gray-300",
//                       option: ({ isFocused, isSelected }) =>
//                         `cursor-pointer px-3 py-2  ${
//                           isSelected
//                             ? "!bg-gray-700 !text-white"
//                             : isFocused
//                             ? "!bg-gray-200"
//                             : "!bg-white"
//                         }`,
//                     }}
//                   />
//                   {errors[`selectSubject-${index}`] && (
//                     <p className="text-sm text-red-500 mt-1">
//                       {errors[`selectSubject-${index}`].message}
//                     </p>
//                   )}
//                 </div>
//                 <div>
//                   <label className="block mb-1 font-medium text-blue-700">
//                     total No of Questions
//                     <span className="text-red-600">*</span>
//                   </label>
//                   <input
//                     type="number"
//                     min="1"
//                     value={item.questions}
//                     placeholder="total No of Questions"
//                     onChange={(e) =>
//                       handleInputChange(index, "questions", e.target.value)
//                     }
//                     className="w-full border px-3 py-2 rounded-lg bg-white border-gray-300"
//                   />
//                   {errors[`questions-${index}`] && (
//                     <p className="mt-1 text-sm text-red-500">
//                       {errors[`questions-${index}`].message}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             ))}

//             <div className="flex items-center justify-between mt-2">
//               <div
//                 onClick={addMore}
//                 className="flex items-center gap-2 font-medium text-blue-700 cursor-pointer"
//               >
//                 <div className="border border-blue-600 w-4 h-4 flex items-center justify-center text-sm font-bold rounded-md pb-1">
//                   +
//                 </div>
//                 <span>Add More</span>
//               </div>

//               {subjects.length > 1 && (
//                 <button
//                   type="button"
//                   onClick={() => removeRow(subjects.length - 1)}
//                   className="flex items-center gap-1 bg-red-700 text-white font-semibold rounded-md justify-center w-20 h-8"
//                 >
//                   <FaTrash className="text-sm" />
//                   <span className="text-sm hidden md:inline">Delete</span>
//                 </button>
//               )}
//             </div>
//           </div>

//           {/* <div className="mt-4 p-4 bg-gray-50 rounded-lg">
//             <h3 className="font-medium mb-2">
//               Total Questions:{" "}
//               {subjects.reduce(
//                 (sum, subject) => sum + Number(subject.questions || 0),
//                 0
//               )}
//             </h3>
//             {error.totalNoOfQuestion && (
//               <p className="text-sm text-red-500">{error.totalNoOfQuestion}</p>
//             )}
//           </div> */}

//           <div className="mt-8 flex justify-end gap-4">
//             <button
//               type="submit"
//               disabled={submitting}
//               className={`bg-blue-900 text-white font-semibold flex items-center rounded-md overflow-hidden ${
//                 submitting ? "opacity-60" : ""
//               }`}
//             >
//               <span className="px-6 py-2 hover:bg-blue-950 flex items-center gap-2">
//                 {submitting && (
//                   <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                 )}
//                 {submitting ? "Saving..." : isEditMode ? "Update" : "Submit"}
//               </span>
//               <span className="bg-blue-700 hover:bg-blue-800 w-10 h-full flex items-center justify-center">
//                 ✓
//               </span>
//             </button>
//           </div>
//         </form>
//       )}
//     </Mainlayout>
//   );
// }


// Imports
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Select from "react-select";
import { FaTrash } from "react-icons/fa";
import Mainlayout from "../../components/Layouts/Mainlayout";
import SessionManager from "../../components/Utils/Session";
import ApiService from "../../Services/ApiService";
import RoutesPath from "../../Utils/RoutesPath";
import * as Yup from "yup";
import ValidationRegex from "../../Utils/Validation";
import LoadingSpinner from "../../components/Reusable/Loading";

// Validation schema using Yup only
const validationSchema = Yup.object().shape({
  mockTestName: ValidationRegex.requiredField,
  selectMedium: ValidationRegex.requiredField,
  selectClass: ValidationRegex.requiredField,
  durationInMins: ValidationRegex.requiredField,
  selectSubject: Yup.array()
    .of(ValidationRegex.requiredField)
    .min(1, "At least one subject is required"),
  subjectsQuestions: Yup.array()
    .of(Yup.number().required().min(1, "Minimum 1 question required")),
  totalNoOfQuestion: ValidationRegex.requiredField,
});

export default function AddTest() {
  const location = useLocation();
  const navigate = useNavigate();
  const isEditMode = location.pathname.includes("edit-test");
  const token = SessionManager.shared.getSessionToken();
  const editData = location.state?.test || null;

  // State declarations
  const [error, setError] = useState({});
  const [mockTestName, setMockTestName] = useState("");
  const [medium, setMedium] = useState("");
  const [classLevel, setClassLevel] = useState("");
  const [duration, setDuration] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [classes, setClasses] = useState([]);
  const [subjectOptions, setSubjectOptions] = useState([]);
  const [subjects, setSubjects] = useState([{ subject: "", questions: "" }]);

  const mediumOptions = [
    { value: "English", label: "English" },
    { value: "Hindi", label: "Hindi" },
    { value: "Marathi", label: "Marathi" },
    { value: "SemiEnglish", label: "SemiEnglish" },
  ];

  // Fetch Classes
  useEffect(() => {
    if (!token) return;
    const fetchClasses = async () => {
      try {
        setLoading(true);
        const res = await ApiService.getAllClasses();
        setClasses(Array.isArray(res.data?.data) ? res.data.data : []);
      } catch (err) {
        console.error("Failed to fetch classes:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchClasses();
  }, [token]);

  // Fetch Subjects by Class
  useEffect(() => {
    if (!classLevel) {
      setSubjectOptions([]);
      return;
    }
    const fetchSubjects = async () => {
      try {
        setLoading(true);
        const res = await ApiService.selectByClass(classLevel);
        if (res.status === 200) {
          setSubjectOptions(Array.isArray(res.data) ? res.data : []);
        }
      } catch (err) {
        console.error("Failed to fetch subjects:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSubjects();
  }, [classLevel]);

  // Prefill in Edit Mode
  useEffect(() => {
    if (isEditMode && editData) {
      setMockTestName(editData.mockTestName || "");
      setMedium(editData.medium?.[0] || "");
      setClassLevel(editData.class?.[0]?._id || "");
      setDuration(editData.duration || "");
      if (Array.isArray(editData.subjects)) {
        const parsed = editData.subjects.map((sub) => ({
          subject:
            typeof sub.subject === "object" ? sub.subject._id : sub.subject,
          questions: sub.questions || "",
        }));
        setSubjects(parsed);
      }
    }
  }, [isEditMode, editData]);

  const classOptions = classes.map((cls) => ({
    value: cls._id,
    label: cls.class,
  }));

  const subjectSelectOptions = subjectOptions.map((sub) => ({
    value: sub._id,
    label: sub.subject,
  }));

  const selectedSubjects = subjects.map((s) => s.subject);

  const addMore = () => {
    setSubjects([...subjects, { subject: "", questions: "" }]);
  };

  const removeRow = (index) => {
    if (subjects.length > 1) {
      setSubjects((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const handleInputChange = (index, key, value) => {
    const updated = [...subjects];
    updated[index][key] = value;
    setSubjects(updated);
  };

  // Final Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const calculatedTotalQuestions = subjects.reduce(
      (sum, subject) => sum + Number(subject.questions || 0),
      0
    );

    const values = {
      mockTestName,
      selectMedium: medium,
      selectClass: classLevel,
      durationInMins: duration,
      selectSubject: subjects.map((s) => s.subject),
      subjectsQuestions: subjects.map((s) => Number(s.questions)),
      totalNoOfQuestion: calculatedTotalQuestions,
    };

    try {
      await validationSchema.validate(values, { abortEarly: false });
      setError({}); // Clear previous

      const payload = {
        mockTestName,
        medium: [medium],
        class: [classLevel],
        duration: Number(duration),
        totalQuestions: calculatedTotalQuestions,
        subjects: subjects.map((s) => s.subject), // ← FIX: send array of strings
        // questions: subjects.map((s) => Number(s.questions)), // optionally include questions separately
      };


      if (isEditMode && editData?._id) {
        payload.id = editData._id;
      }

      await ApiService.AddMockTest(payload, token);
      alert(isEditMode ? "Mock Test Updated!" : "Mock Test Created!");
      navigate(RoutesPath.viewTest);
    } catch (err) {
      if (err.name === "ValidationError") {
        const newErrors = {};
        err.inner.forEach((error) => {
          const path = error.path;
          if (path.includes("selectSubject[")) {
            const index = path.match(/\[(\d+)\]/)[1];
            newErrors[`selectSubject-${index}`] = error.message;
          } else if (path.includes("subjectsQuestions[")) {
            const index = path.match(/\[(\d+)\]/)[1];
            newErrors[`questions-${index}`] = error.message;
          } else {
            newErrors[path] = error.message;
          }
        });
        setError(newErrors);
      } else {
        console.error("Submit error:", err);
        alert("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Mainlayout>
      <div className="bg-gray-100 h-16 w-full ml-6 pr-12 flex items-center justify-between pt-2 font-bold text-lg">
        MOCK TEST
        <span className="font-medium text-sm">
          <Link to={RoutesPath.login}>Dashboard</Link> &gt;{" "}
          <Link
            to={RoutesPath.mockTest}
            className="text-blue-800 hover:text-blue-700"
          >
            Mock Test
          </Link>
        </span>
      </div>

      {loading ? (
        <LoadingSpinner text="Loading form data..." />
      ) : (
        <form
          onSubmit={handleSubmit}
          className="p-6 mx-6 bg-white rounded shadow-md max-w-full"
        >
          <h2 className="text-2xl font-semibold mb-6">
            {isEditMode ? "Update Mock Test" : "Create Mock Test"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-1 font-medium text-gray-700">
                Mock Test Name<span className="text-red-600">*</span>
              </label>
              <input
                className="w-full border px-3 py-2 rounded-lg border-gray-300"
                placeholder="Enter Mock Test"
                value={mockTestName}
                onChange={(e) => setMockTestName(e.target.value)}
              />
              {error.mockTestName && (
                <p className="mt-1 text-sm text-red-500">
                  {error.mockTestName}
                </p>
              )}
            </div>

            <div>
              <label className="block mb-1 font-medium">
                Select Medium<span className="text-red-600">*</span>
              </label>
              <Select
                options={mediumOptions}
                value={mediumOptions.find((opt) => opt.value === medium)}
                onChange={(selected) => setMedium(selected?.value || "")}
              />
              {error.selectMedium && (
                <p className="mt-1 text-sm text-red-500">
                  {error.selectMedium}
                </p>
              )}
            </div>

            <div>
              <label className="block mb-1 font-medium">
                Select Class<span className="text-red-600">*</span>
              </label>
              <Select
                options={classOptions}
                value={classOptions.find((opt) => opt.value === classLevel)}
                onChange={(selected) => setClassLevel(selected?.value || "")}
              />
              {error.selectClass && (
                <p className="mt-1 text-sm text-red-500">{error.selectClass}</p>
              )}
            </div>

            <div>
              <label className="block mb-1 font-medium text-gray-700">
                Duration in Mins<span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                min="30"
                className="w-full border px-3 py-2 rounded-lg border-gray-300"
                value={duration}
                placeholder="Enter Duration in Mins"
                onChange={(e) => setDuration(e.target.value)}
              />
              {error.durationInMins && (
                <p className="mt-1 text-sm text-red-500">
                  {error.durationInMins}
                </p>
              )}
            </div>
          </div>

          {/* Subjects */}
          <div className="bg-blue-50 border-l-2 border-blue-700 p-6 mt-6 rounded-lg">
            {subjects.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4"
              >
                <div>
                  <label className="block mb-1 font-medium text-blue-700">
                    Select Subject<span className="text-red-600">*</span>
                  </label>
                  <Select
                    options={subjectSelectOptions.filter(
                      (s) =>
                        !selectedSubjects.includes(s.value) ||
                        s.value === item.subject
                    )}
                    value={subjectSelectOptions.find(
                      (opt) => opt.value === item.subject
                    )}
                    onChange={(selected) =>
                      handleInputChange(index, "subject", selected?.value || "")
                    }
                  />
                  {error[`selectSubject-${index}`] && (
                    <p className="text-sm text-red-500 mt-1">
                      {error[`selectSubject-${index}`]}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block mb-1 font-medium text-blue-700">
                    Total No of Questions
                    <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={item.questions}
                    placeholder="Enter number"
                    onChange={(e) =>
                      handleInputChange(index, "questions", e.target.value)
                    }
                    className="w-full border px-3 py-2 rounded-lg bg-white border-gray-300"
                  />
                  {error[`questions-${index}`] && (
                    <p className="mt-1 text-sm text-red-500">
                      {error[`questions-${index}`]}
                    </p>
                  )}
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between mt-2">
              <div
                onClick={addMore}
                className="flex items-center gap-2 font-medium text-blue-700 cursor-pointer"
              >
                <div className="border border-blue-600 w-4 h-4 flex items-center justify-center text-sm font-bold rounded-md pb-1">
                  +
                </div>
                <span>Add More</span>
              </div>

              {subjects.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeRow(subjects.length - 1)}
                  className="flex items-center gap-1 bg-red-700 text-white font-semibold rounded-md justify-center w-20 h-8"
                >
                  <FaTrash className="text-sm" />
                  <span className="text-sm hidden md:inline">Delete</span>
                </button>
              )}
            </div>
          </div>

          {/* Submit */}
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
      )}
    </Mainlayout>
  );
}
