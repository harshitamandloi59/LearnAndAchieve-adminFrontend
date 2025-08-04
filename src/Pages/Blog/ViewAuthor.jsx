// import React, { useState, useEffect } from "react";
// import Mainlayout from "../../components/Layouts/Mainlayout";
// import SessionManager from "../../components/Utils/Session";
// import { useNavigate, Link } from "react-router-dom";
// import ConfirmationModal from "../../Modal/ConfirmationModel";
// import { FaExclamation, FaTrash, FaSearch, FaPen } from "react-icons/fa";
// import ApiService from "../../Services/ApiService";
// import RoutesPath from "../../Utils/RoutesPath";
// import Button from "../../components/Reusable/Button";

// export default function ViewAuthor() {
//   const [tests, setTests] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedTests, setSelectedTests] = useState([]);
//   const [selectAll, setSelectAll] = useState(false);
//   const [showConfirmModal, setShowConfirmModal] = useState(false);
//   const [modalData, setModalData] = useState({
//     icon: null,
//     text: "",
//     color: "orange",
//     onConfirm: () => {},
//   });

//   const [limit] = useState(5);
//   const [totalPages, setTotalPages] = useState(0);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalCount, setTotalCount] = useState(0);
//   const Navigate = useNavigate();

//   const fetchTests = async (term = "", page = 1) => {
//     try {
//       const offset = (page - 1) * limit;
//       const response = await ApiService.getAllMockTest(term, limit, offset);
//       setTests(response.data.mockTests);
//       setTotalPages(Math.ceil((response.data.total || 0) / limit));
//       setTotalCount(response.data.total || 0);
//       setCurrentPage(page);
//     } catch (error) {
//       console.error("Fetching mock tests error:", error);
//     }
//   };

//   useEffect(() => {
//     const delayDebounce = setTimeout(() => {
//       fetchTests(searchTerm.trim(), 1);
//     }, 300);
//     return () => clearTimeout(delayDebounce);
//   }, [searchTerm]);

//   useEffect(() => {
//     fetchTests(searchTerm.trim(), currentPage);
//   }, [currentPage]);

//   const handleStatusToggle = async (id, currentStatus) => {
//     const newStatus = currentStatus === "active" ? "inactive" : "active";
//     try {
//       await ApiService.statusChange(id, newStatus);
//       setTests((prev) =>
//         prev.map((t) => (t._id === id ? { ...t, status: newStatus } : t))
//       );
//     } catch (error) {
//       console.error("Error updating status:", error);
//     }
//   };

//   const handleDelete = async (id) => {
//     await ApiService.deleteMockTest({ id });
//     setTests((prev) => prev.filter((t) => t._id !== id));
//   };

//   const handleBulkDelete = () => {
//     showModal(
//       <FaTrash />,
//       "Are you sure you want to delete selected tests?",
//       "red",
//       async () => {
//         await ApiService.deleteMockTest({ ids: selectedTests });
//         setTests((prev) => prev.filter((t) => !selectedTests.includes(t._id)));
//         setSelectedTests([]);
//         setSelectAll(false);
//       }
//     );
//   };

//   const toggleCheckbox = (id) => {
//     setSelectedTests((prev) =>
//       prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
//     );
//   };

//   const toggleSelectAll = () => {
//     if (selectAll) {
//       setSelectedTests([]);
//       setSelectAll(false);
//     } else {
//       setSelectedTests(tests.map((t) => t._id));
//       setSelectAll(true);
//     }
//   };

//   const showModal = (icon, text, color, onConfirm) => {
//     setModalData({ icon, text, color, onConfirm });
//     setShowConfirmModal(true);
//   };

//   return (
//     <Mainlayout>
//       <div className="bg-gray-100 min-h-screen p-6">
//         <div className="max-w-7xl mx-auto">
//           {/* ✅ Updated heading with right-aligned breadcrumb */}
//           <div className="flex items-center justify-between mb-3">
//             <h1 className="text-lg font-bold">AUTHORS</h1>
//             <span className="font-medium text-sm">
//               <Link to={RoutesPath.login}>Dashboard</Link> &gt;{" "}
//               <Link
//                 to={RoutesPath.mockTest}
//                 className="text-blue-800 hover:text-blue-700"
//               >
//                 Authors
//               </Link>
//             </span>
//           </div>

//           <div className="bg-white p-4 rounded shadow space-y-4">
//             <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//               <div className="flex flex-col">
//                 <span className="text-lg font-medium">Authors List</span>
//                 <button
//                   onClick={handleBulkDelete}
//                   disabled={selectedTests.length === 0}
//                   className={`w-9 h-9 mt-1 text-white rounded flex items-center justify-center ${
//                     selectedTests.length === 0
//                       ? "bg-red-200"
//                       : "bg-red-600 hover:bg-red-700"
//                   }`}
//                   title="Delete selected"
//                 >
//                   <FaTrash />
//                 </button>
//               </div>

//               <div className="flex items-center gap-5">
//                 <div className="relative">
//                   <input
//                     type="text"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     placeholder="Search Author name"
//                     className="border font-semibold rounded-md px-4 py-2 pr-10 focus:outline-none focus:ring-1 focus:ring-blue-300 bg-gray-100"
//                   />
//                   <FaSearch className="absolute right-3 top-4 text-gray-400 text-sm" />
//                 </div>

//                 <Button onClick={() => Navigate(RoutesPath.addTest)}>
//                   Add Author
//                 </Button>
//               </div>
//             </div>

//             <div className="overflow-x-auto">
//               <table className="min-w-full divide-y divide-gray-200 text-sm">
//                 <thead className="bg-blue-100">
//                   <tr>
//                     <th className="px-4 py-2 text-center">
//                       <input
//                         type="checkbox"
//                         checked={selectAll}
//                         onChange={toggleSelectAll}
//                       />
//                     </th>
//                     <th className="px-4 py-2 text-left">Sr No.</th>
//                     <th className="px-4 py-2 text-left"> Name</th>
//                     <th className="px-4 py-2 text-left">Current Status</th>
//                     <th className="px-4 py-2 text-left">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-300">
//                   {tests.length > 0 ? (
//                     tests.map((test, index) => (
//                       <tr key={test._id}>
//                         <td className="px-4 py-2 text-center">
//                           <input
//                             type="checkbox"
//                             checked={selectedTests.includes(test._id)}
//                             onChange={() => toggleCheckbox(test._id)}
//                           />
//                         </td>
//                         <td className="px-4 py-2">
//                           {(currentPage - 1) * limit + index + 1}
//                         </td>
//                         <td className="px-4 py-2">{test.mockTestName}</td>
//                         <td className="px-4 py-2">
//                           <div
//                             onClick={() =>
//                               showModal(
//                                 <FaExclamation />,
//                                 "Are you sure you want to change the status?",
//                                 "orange",
//                                 () => handleStatusToggle(test._id, test.status)
//                               )
//                             }
//                             className={`relative w-8 h-4 rounded-full transition-colors duration-300 cursor-pointer ${
//                               test.status === "active"
//                                 ? "bg-blue-600"
//                                 : "bg-gray-300"
//                             }`}
//                           >
//                             <div
//                               className={`absolute top-[2px] h-3 w-3 bg-white rounded-full transition-all duration-300 ${
//                                 test.status === "active"
//                                   ? "left-[18px]"
//                                   : "left-[2px]"
//                               }`}
//                             />
//                           </div>
//                         </td>
//                         <td className="px-4 py-3 space-x-2 w-32">
//                           <button
//                             onClick={() => {
//                               const enrichedTest = {
//                                 ...test,
//                                 subjects: test.subjects.map((sub) => ({
//                                   subject: sub,
//                                   questions: test.totalQuestions || 10,
//                                 })),
//                               };
//                               Navigate(RoutesPath.editTest, {
//                                 state: { test: enrichedTest },
//                               });
//                             }}
//                             className="inline-flex h-8 w-8 items-center justify-center rounded bg-green-100 text-green-700 hover:bg-green-200"
//                             title="Edit"
//                           >
//                             <FaPen />
//                           </button>

//                           <button
//                             onClick={() =>
//                               showModal(
//                                 <FaTrash />,
//                                 "Are you sure you want to delete this test?",
//                                 "red",
//                                 () => handleDelete(test._id)
//                               )
//                             }
//                             className="inline-flex h-8 w-8 items-center justify-center rounded bg-red-100 text-red-600 hover:bg-red-200"
//                             title="Delete"
//                           >
//                             <FaTrash />
//                           </button>
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan="5"
//                         className="px-4 py-4 text-center text-gray-500"
//                       >
//                         No mock tests found.
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>

//             {totalPages > 1 && (
//               <div className="flex justify-between items-center mt-4 text-md text-gray-400">
//                 <div className="px-2">
//                   Showing {(currentPage - 1) * limit + 1} to{" "}
//                   {Math.min(currentPage * limit, totalCount)} of {totalCount}{" "}
//                   entries
//                 </div>
//                 <ul className="flex items-center gap-2 text-sm select-none">
//                   <li>
//                     <button
//                       onClick={() =>
//                         setCurrentPage((prev) => Math.max(prev - 1, 1))
//                       }
//                       disabled={currentPage === 1}
//                       className={`px-4 py-1.5 rounded font-semibold ${
//                         currentPage === 1
//                           ? "text-blue-700"
//                           : "text-gray-400 cursor-pointer"
//                       }`}
//                     >
//                       Prev
//                     </button>
//                   </li>

//                   {[...Array(totalPages)].map((_, i) => {
//                     const page = i + 1;
//                     const visible =
//                       page === 1 ||
//                       page === totalPages ||
//                       (page >= currentPage - 2 && page <= currentPage + 2);
//                     const beforeDots = page === currentPage - 3;
//                     const afterDots = page === currentPage + 3;

//                     if (beforeDots || afterDots) {
//                       return (
//                         <li key={`dots-${page}`} className="text-gray-400 px-2">
//                           ...
//                         </li>
//                       );
//                     }

//                     return visible ? (
//                       <li key={page}>
//                         <button
//                           onClick={() => setCurrentPage(page)}
//                           className={`px-4 py-1.5 rounded-md font-semibold border ${
//                             page === currentPage
//                               ? "bg-blue-800 text-white"
//                               : "bg-white text-black hover:bg-gray-100 border-gray-100"
//                           }`}
//                         >
//                           {page}
//                         </button>
//                       </li>
//                     ) : null;
//                   })}

//                   <li>
//                     <button
//                       onClick={() =>
//                         setCurrentPage((prev) => Math.min(prev + 1, totalPages))
//                       }
//                       disabled={currentPage === totalPages}
//                       className={`px-3 py-1 rounded font-semibold ${
//                         currentPage === totalPages
//                           ? "text-blue-700"
//                           : "text-gray-400 cursor-pointer"
//                       }`}
//                     >
//                       Next
//                     </button>
//                   </li>
//                 </ul>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {showConfirmModal && (
//         <ConfirmationModal
//           icon={modalData.icon}
//           text={modalData.text}
//           color={modalData.color}
//           onConfirm={() => {
//             modalData.onConfirm();
//             setShowConfirmModal(false);
//           }}
//           onCancel={() => setShowConfirmModal(false)}
//         />
//       )}
//     </Mainlayout>
//   );
// }
// ==================================================================================================
// import React, { useState, useEffect } from "react";
// import Mainlayout from "../../components/Layouts/Mainlayout";
// import SessionManager from "../../components/Utils/Session";
// import { Link, useNavigate } from "react-router-dom";
// import ConfirmationModal from "../../Modal/ConfirmationModel";
// import { FaExclamation, FaTrash, FaSearch, FaPen } from "react-icons/fa";
// import ApiService from "../../Services/ApiService";
// import RoutesPath from "../../Utils/RoutesPath";
// import Button from "../../components/Reusable/Button";

// export default function ViewAuthor() {
//   const [authors, setAuthors] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedAuthors, setSelectedAuthors] = useState([]);
//   const [selectAll, setSelectAll] = useState(false);
//   const [showConfirmModal, setShowConfirmModal] = useState(false);
//   const [modalData, setModalData] = useState({
//     icon: null,
//     text: "",
//     color: "orange",
//     onConfirm: () => {},
//   });

//   const [limit] = useState(5);
//   const [totalPages, setTotalPages] = useState(0);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalCount, setTotalCount] = useState(0);
//   const navigate = useNavigate();

//   const fetchAuthors = async (term = "", page = 1) => {
//     try {
//       const offset = (page - 1) * limit;
//       const response = await ApiService.getAllAuthors(term, limit, offset);
//       setAuthors(response.data.authors || []);
//       setTotalPages(Math.ceil((response.data.totalCount || 0) / limit));
//       setTotalCount(response.data.totalCount || 0);

//       setCurrentPage(page);
//     } catch (error) {
//       console.error("Error fetching authors:", error);
//     }
//   };

//   useEffect(() => {
//     const delayDebounce = setTimeout(() => {
//       fetchAuthors(searchTerm.trim(), 1);
//     }, 300);
//     return () => clearTimeout(delayDebounce);
//   }, [searchTerm]);

//   useEffect(() => {
//     fetchAuthors(searchTerm.trim(), currentPage);
//   }, [currentPage]);

//   const handleDelete = async (id) => {
//     await ApiService.authorDelete({ id });
//     setAuthors((prev) => prev.filter((a) => a._id !== id));
//   };

//   const handleBulkDelete = () => {
//     showModal(
//       <FaTrash />,
//       "Are you sure you want to delete selected authors?",
//       "red",
//       async () => {
//         await ApiService.authorDelete({ ids: selectedAuthors });
//         setAuthors((prev) =>
//           prev.filter((a) => !selectedAuthors.includes(a._id))
//         );
//         setSelectedAuthors([]);
//         setSelectAll(false);
//       }
//     );
//   };

//   const toggleCheckbox = (id) => {
//     setSelectedAuthors((prev) =>
//       prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
//     );
//   };

//   const toggleSelectAll = () => {
//     if (selectAll) {
//       setSelectedAuthors([]);
//       setSelectAll(false);
//     } else {
//       setSelectedAuthors(authors.map((a) => a._id));
//       setSelectAll(true);
//     }
//   };

//   const showModal = (icon, text, color, onConfirm) => {
//     setModalData({ icon, text, color, onConfirm });
//     setShowConfirmModal(true);
//   };

//   return (
//     <Mainlayout>
//       <div className="bg-gray-100 min-h-screen p-6">
//         <div className="max-w-7xl mx-auto">
//           <div className="flex items-center justify-between mb-3">
//             <h1 className="text-lg font-bold">Author</h1>
//             <span className="font-medium text-sm">
//               <Link to={RoutesPath.login}>Dashboard</Link> &gt;{" "}
//               <Link
//                 to={RoutesPath.viewAuthor}
//                 className="text-blue-800 hover:text-blue-700"
//               >
//                 Author
//               </Link>
//             </span>
//           </div>

//           <div className="bg-white p-4 rounded shadow space-y-4">
//             <div className="flex flex-wrap md:flex-row md:items-center md:justify-between gap-4">
//               <div className="flex flex-col">
//                 <span className="text-lg font-medium">Author List</span>
//                 <button
//                   onClick={handleBulkDelete}
//                   disabled={selectedAuthors.length === 0}
//                   className={`w-9 h-9 mt-1 text-white rounded flex items-center justify-center ${
//                     selectedAuthors.length === 0
//                       ? "bg-red-200"
//                       : "bg-red-600 hover:bg-red-700"
//                   }`}
//                   title="Delete selected"
//                 >
//                   <FaTrash />
//                 </button>
//               </div>

//               <div className="flex items-center gap-5">
//                 <div className="relative">
//                   <input
//                     type="text"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     placeholder="Search author name"
//                     className="border font-semibold rounded-md px-4 py-2 pr-10 focus:outline-none   bg-gray-100"
//                   />
//                   <FaSearch className="absolute right-3 top-4 text-gray-400 text-sm" />
//                 </div>

//                 <Button onClick={() => navigate(RoutesPath.addAuthor)}>
//                   Add Author
//                 </Button>
//               </div>
//             </div>

//             <div className="overflow-x-auto">
//               <table className="min-w-full divide-y divide-gray-200 text-sm">
//                 <thead className="bg-blue-100">
//                   <tr>
//                     <th className="px-4 py-2 text-center">
//                       <input
//                         type="checkbox"
//                         checked={selectAll}
//                         onChange={toggleSelectAll}
//                       />
//                     </th>
//                     <th className="px-4 py-2 text-left">Sr No.</th>
//                     <th className="px-4 py-2 text-left">Name</th>
//                     <th className="px-4 py-2 text-left">Brief Intro</th>
//                     <th className="px-4 py-2 text-left">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-300">
//                   {authors.length > 0 ? (
//                     authors.map((author, index) => (
//                       <tr key={author._id}>
//                         <td className="px-4 py-2 text-center">
//                           <input
//                             type="checkbox"
//                             checked={selectedAuthors.includes(author._id)}
//                             onChange={() => toggleCheckbox(author._id)}
//                           />
//                         </td>
//                         <td className="px-4 py-2">
//                           {(currentPage - 1) * limit + index + 1}
//                         </td>
//                         <td className="px-4 py-2">{author.name}</td>
//                         <td className="px-4 py-2">{author.briefIntro}</td>
//                         <td className="px-4 py-3 space-x-2 w-32">
//                           <button
//                             onClick={() =>
//                               navigate(RoutesPath.editAuthor, {
//                                 state: { author },
//                               })
//                             }
//                             className="inline-flex h-8 w-8 items-center justify-center rounded bg-green-100 text-green-700 hover:bg-green-200"
//                             title="Edit"
//                           >
//                             <FaPen />
//                           </button>

//                           <button
//                             onClick={() =>
//                               showModal(
//                                 <FaTrash />,
//                                 "Are you sure you want to delete this author?",
//                                 "red",
//                                 () => handleDelete(author._id)
//                               )
//                             }
//                             className="inline-flex h-8 w-8 items-center justify-center rounded bg-red-100 text-red-600 hover:bg-red-200"
//                             title="Delete"
//                           >
//                             <FaTrash />
//                           </button>
//                         </td>
//                       </tr>
//                     ))
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan="5"
//                         className="px-4 py-4 text-center text-gray-500"
//                       >
//                         No authors found.
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>

//             {totalPages > 1 && (
//               <div className="flex justify-between items-center mt-4 text-md text-gray-400">
//                 <div className="px-2">
//                   Showing {(currentPage - 1) * limit + 1} to{" "}
//                   {Math.min(currentPage * limit, totalCount)} of {totalCount}{" "}
//                   entries
//                 </div>
//                 <ul className="flex items-center gap-2 text-sm select-none">
//                   <li>
//                     <button
//                       onClick={() =>
//                         setCurrentPage((prev) => Math.max(prev - 1, 1))
//                       }
//                       disabled={currentPage === 1}
//                       className={`px-4 py-1.5 rounded font-semibold ${
//                         currentPage === 1
//                           ? "text-blue-700"
//                           : "text-gray-400 cursor-pointer"
//                       }`}
//                     >
//                       Prev
//                     </button>
//                   </li>
//                   {[...Array(totalPages)].map((_, i) => {
//                     const page = i + 1;
//                     const visible =
//                       page === 1 ||
//                       page === totalPages ||
//                       (page >= currentPage - 2 && page <= currentPage + 2);
//                     const beforeDots = page === currentPage - 3;
//                     const afterDots = page === currentPage + 3;

//                     if (beforeDots || afterDots) {
//                       return (
//                         <li key={`dots-${page}`} className="text-gray-400 px-2">
//                           ...
//                         </li>
//                       );
//                     }

//                     return visible ? (
//                       <li key={page}>
//                         <button
//                           onClick={() => setCurrentPage(page)}
//                           className={`px-4 py-1.5 rounded-md font-semibold border ${
//                             page === currentPage
//                               ? "bg-blue-800 text-white"
//                               : "bg-white text-black hover:bg-gray-100 border-gray-100"
//                           }`}
//                         >
//                           {page}
//                         </button>
//                       </li>
//                     ) : null;
//                   })}
//                   <li>
//                     <button
//                       onClick={() =>
//                         setCurrentPage((prev) => Math.min(prev + 1, totalPages))
//                       }
//                       disabled={currentPage === totalPages}
//                       className={`px-3 py-1 rounded font-semibold ${
//                         currentPage === totalPages
//                           ? "text-blue-700"
//                           : "text-gray-400 cursor-pointer"
//                       }`}
//                     >
//                       Next
//                     </button>
//                   </li>
//                 </ul>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {showConfirmModal && (
//         <ConfirmationModal
//           icon={modalData.icon}
//           text={modalData.text}
//           color={modalData.color}
//           onConfirm={() => {
//             modalData.onConfirm();
//             setShowConfirmModal(false);
//           }}
//           onCancel={() => setShowConfirmModal(false)}
//         />
//       )}
//     </Mainlayout>
//   );
// }
// -------------------------------------


import React, { useState, useEffect } from "react";
import Mainlayout from "../../components/Layouts/Mainlayout";
import SessionManager from "../../components/Utils/Session";
import { Link, useNavigate } from "react-router-dom";
import ConfirmationModal from "../../Modal/ConfirmationModel";
import { FaExclamation, FaTrash, FaSearch, FaPen } from "react-icons/fa";
import ApiService from "../../Services/ApiService";
import RoutesPath from "../../Utils/RoutesPath";
import Button from "../../components/Reusable/Button";

export default function ViewAuthor() {
  const [authors, setAuthors] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAuthors, setSelectedAuthors] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [modalData, setModalData] = useState({
    icon: null,
    text: "",
    color: "orange",
    onConfirm: () => {},
  });

  const [limit] = useState(5);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const navigate = useNavigate();

  const fetchAuthors = async (term = "", page = 1) => {
    try {
      const offset = (page - 1) * limit;
      const response = await ApiService.getAllAuthors(term, limit, offset);
      setAuthors(response.data.authors || []);
      setTotalPages(Math.ceil((response.data.totalCount || 0) / limit));
      setTotalCount(response.data.totalCount || 0);

      setCurrentPage(page);
    } catch (error) {
      console.error("Error fetching authors:", error);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchAuthors(searchTerm.trim(), 1);
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  useEffect(() => {
    fetchAuthors(searchTerm.trim(), currentPage);
  }, [currentPage]);

  const handleDelete = async (id) => {
    await ApiService.authorDelete({ id });
    setAuthors((prev) => prev.filter((a) => a._id !== id));
  };

  const handleBulkDelete = () => {
    showModal(
      <FaTrash />,
      "Are you sure you want to delete selected authors?",
      "red",
      async () => {
        await ApiService.authorDelete({ ids: selectedAuthors });
        setAuthors((prev) =>
          prev.filter((a) => !selectedAuthors.includes(a._id))
        );
        setSelectedAuthors([]);
        setSelectAll(false);
      }
    );
  };

  const toggleCheckbox = (id) => {
    setSelectedAuthors((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedAuthors([]);
      setSelectAll(false);
    } else {
      setSelectedAuthors(authors.map((a) => a._id));
      setSelectAll(true);
    }
  };

  const showModal = (icon, text, color, onConfirm) => {
    setModalData({ icon, text, color, onConfirm });
    setShowConfirmModal(true);
  };
const handleStatusToggle = async (id, newStatus) => {
  try {
    await ApiService.authorStatusChange(id, newStatus);
    setAuthors((prevAuthors) =>
      prevAuthors.map((author) =>
        author._id === id ? { ...author, isActive: newStatus } : author
      )
    );
  } catch (error) {
    console.error("Error toggling status:", error);
  }
};

  return (
    <Mainlayout>
      <div className="bg-gray-100 min-h-screen p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-lg font-bold">Author</h1>
            <span className="font-medium text-sm">
              <Link to={RoutesPath.login}>Dashboard</Link> &gt;{" "}
              <Link
                to={RoutesPath.viewAuthor}
                className="text-blue-800 hover:text-blue-700"
              >
                Author
              </Link>
            </span>
          </div>

          <div className="bg-white p-4 rounded shadow space-y-4">
            <div className="flex flex-wrap md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex flex-col">
                <span className="text-lg font-medium">Author List</span>
                <button
                  onClick={handleBulkDelete}
                  disabled={selectedAuthors.length === 0}
                  className={`w-9 h-9 mt-1 text-white rounded flex items-center justify-center ${
                    selectedAuthors.length === 0
                      ? "bg-red-200"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                  title="Delete selected"
                >
                  <FaTrash />
                </button>
              </div>

              <div className="flex items-center gap-5">
                <div className="relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search author name"
                    className="border font-semibold rounded-md px-4 py-2 pr-10 focus:outline-none   bg-gray-100"
                  />
                  <FaSearch className="absolute right-3 top-4 text-gray-400 text-sm" />
                </div>

                <Button onClick={() => navigate(RoutesPath.addAuthor)}>
                  Add Author
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-blue-100">
                  <tr>
                    <th className="px-4 py-2 text-center">
                      <input
                        type="checkbox"
                        checked={selectAll}
                        onChange={toggleSelectAll}
                      />
                    </th>
                    <th className="px-4 py-2 text-left">Sr No.</th>
                    <th className="px-4 py-2 text-left">Name</th>
                    <th className="px-4 py-2 text-left">Current status</th>
                    <th className="px-4 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-300">
                  {authors.length > 0 ? (
                    authors.map((author, index) => (
                      <tr key={author._id}>
                        <td className="px-4 py-2 text-center">
                          <input
                            type="checkbox"
                            checked={selectedAuthors.includes(author._id)}
                            onChange={() => toggleCheckbox(author._id)}
                          />
                        </td>
                        <td className="px-4 py-2">
                          {(currentPage - 1) * limit + index + 1}
                        </td>
                        <td className="px-4 py-2">{author.name}</td>
                        <td className="px-4 py-2">
                          <div
                            onClick={() =>
                              showModal(
                                <FaExclamation />,
                                "Are you sure you want to change the status?",
                                "orange",
                                () =>
                                  handleStatusToggle(
                                    author._id,
                                    !author.isActive
                                  )
                              )
                            }
                            className={`relative w-8 h-4 rounded-full transition-colors duration-300 cursor-pointer ${
                              author.isActive ? "bg-blue-600" : "bg-gray-300"
                            }`}
                          >
                            <div
                              className={`absolute top-[1.75px] h-3 w-3 bg-white rounded-full transition-all duration-300 ${
                                author.isActive ? "left-[18px]" : "left-[2px]"
                              }`}
                            />
                          </div>
                        </td>

                        <td className="px-4 py-3 space-x-2 w-32">
                          <button
                            onClick={() =>
                              navigate(RoutesPath.editAuthor, {
                                state: { author },
                              })
                            }
                            className="inline-flex h-8 w-8 items-center justify-center rounded bg-green-100 text-green-700 hover:bg-green-200"
                            title="Edit"
                          >
                            <FaPen />
                          </button>

                          <button
                            onClick={() =>
                              showModal(
                                <FaTrash />,
                                "Are you sure you want to delete this author?",
                                "red",
                                () => handleDelete(author._id)
                              )
                            }
                            className="inline-flex h-8 w-8 items-center justify-center rounded bg-red-100 text-red-600 hover:bg-red-200"
                            title="Delete"
                          >
                            <FaTrash />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="5"
                        className="px-4 py-4 text-center text-gray-500"
                      >
                        No authors found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="flex justify-between items-center mt-4 text-md text-gray-400">
                <div className="px-2">
                  Showing {(currentPage - 1) * limit + 1} to{" "}
                  {Math.min(currentPage * limit, totalCount)} of {totalCount}{" "}
                  entries
                </div>
                <ul className="flex items-center gap-2 text-sm select-none">
                  <li>
                    <button
                      onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 1))
                      }
                      disabled={currentPage === 1}
                      className={`px-4 py-1.5 rounded font-semibold ${
                        currentPage === 1
                          ? "text-blue-700"
                          : "text-gray-400 cursor-pointer"
                      }`}
                    >
                      Prev
                    </button>
                  </li>
                  {[...Array(totalPages)].map((_, i) => {
                    const page = i + 1;
                    const visible =
                      page === 1 ||
                      page === totalPages ||
                      (page >= currentPage - 2 && page <= currentPage + 2);
                    const beforeDots = page === currentPage - 3;
                    const afterDots = page === currentPage + 3;

                    if (beforeDots || afterDots) {
                      return (
                        <li key={`dots-${page}`} className="text-gray-400 px-2">
                          ...
                        </li>
                      );
                    }

                    return visible ? (
                      <li key={page}>
                        <button
                          onClick={() => setCurrentPage(page)}
                          className={`px-4 py-1.5 rounded-md font-semibold border ${
                            page === currentPage
                              ? "bg-blue-800 text-white"
                              : "bg-white text-black hover:bg-gray-100 border-gray-100"
                          }`}
                        >
                          {page}
                        </button>
                      </li>
                    ) : null;
                  })}
                  <li>
                    <button
                      onClick={() =>
                        setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                      }
                      disabled={currentPage === totalPages}
                      className={`px-3 py-1 rounded font-semibold ${
                        currentPage === totalPages
                          ? "text-blue-700"
                          : "text-gray-400 cursor-pointer"
                      }`}
                    >
                      Next
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {showConfirmModal && (
        <ConfirmationModal
          icon={modalData.icon}
          text={modalData.text}
          color={modalData.color}
          onConfirm={() => {
            modalData.onConfirm();
            setShowConfirmModal(false);
          }}
          onCancel={() => setShowConfirmModal(false)}
        />
      )}
    </Mainlayout>
  );
}
