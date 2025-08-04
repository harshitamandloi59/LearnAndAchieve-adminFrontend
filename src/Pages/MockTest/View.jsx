


// import React, { useState, useEffect } from "react";
// import Mainlayout from "../../components/Layouts/Mainlayout";
// import SessionManager from "../../components/Utils/Session";
// import { useNavigate } from "react-router-dom";
// import ConfirmationModal from "../../Modal/ConfirmationModel";
// import { FaExclamation, FaTrash, FaSearch, FaPen } from "react-icons/fa";
// import ApiService from "../../Services/ApiService";
// import RoutesPath from "../../Utils/RoutesPath";
// import Button from "../../components/Reusable/Button";

// export default function ViewTest() {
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

//   const Navigate = useNavigate();

//   const fetchTests = async (term = "", page = 1) => {
//     try {
//       const offset = (page - 1) * limit;
//       const response = await ApiService.getAllMockTest(term, limit, offset);
//       setTests(response.data.mockTests);
//       setTotalPages(Math.ceil((response.data.total || 0) / limit));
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
//     await ApiService.deleteMockTest({id});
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
//       <div className="bg-gray-100 min-h-screen p-4">
//         <div className="max-w-7xl mx-auto space-y-6">
//           <h1 className="text-2xl font-semibold">Mock Test</h1>

//           <div className="bg-white p-4 rounded shadow space-y-4">
//             <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//               <div className="flex flex-col">
//                 <span className="text-lg font-medium">Mock Test List</span>
//                 <button
//                   onClick={handleBulkDelete}
//                   disabled={selectedTests.length === 0}
//                   className={`w-9 h-9 mt-1 text-white rounded flex items-center justify-center ${
//                     selectedTests.length === 0
//                       ? "bg-red-400"
//                       : "bg-red-600 hover:bg-red-700"
//                   }`}
//                   title="Delete selected"
//                 >
//                   <FaTrash />
//                 </button>
//               </div>

//               <div className="flex items-center gap-2">
//                 <div className="relative">
//                   <input
//                     type="text"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     placeholder="Search mock test name"
//                     className="border font-semibold rounded-md px-4 py-2 pr-10 focus:outline-none focus:ring-1 focus:ring-blue-300 bg-gray-100"
//                   />
//                   <FaSearch className="absolute right-3 top-4 text-gray-400 text-sm" />
//                 </div>

//                 <Button onClick={() => Navigate(RoutesPath.addTest)}>
//                   Add Mock Test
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
//                     <th className="px-4 py-2 text-left">Mock Test Name</th>
//                     <th className="px-4 py-2 text-left">Current Status</th>
//                     <th className="px-4 py-2 text-left">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-100">
//                   {tests.length > 0 ? (
//                     tests.map((test, index) => (
//                       <tr key={test._id} className="hover:bg-gray-50">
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

//             {/* Pagination UI aligned to the right */}
//             {totalPages > 1 && (
//               <div className="mt-4">
//                 <div className="flex justify-end">
//                   <ul className="inline-flex items-center border rounded overflow-hidden text-sm select-none">
//                     <li>
//                       <button
//                         onClick={() =>
//                           setCurrentPage((prev) => Math.max(prev - 1, 1))
//                         }
//                         disabled={currentPage === 1}
//                         className="px-3 py-1 border-r disabled:opacity-50"
//                       >
//                         Prev
//                       </button>
//                     </li>

//                     {[...Array(totalPages)].map((_, i) => {
//                       const page = i + 1;
//                       const visible =
//                         page === 1 ||
//                         page === totalPages ||
//                         (page >= currentPage - 2 && page <= currentPage + 2);
//                       const beforeDots = page === currentPage - 3;
//                       const afterDots = page === currentPage + 3;

//                       if (beforeDots || afterDots) {
//                         return (
//                           <li
//                             key={`dots-${page}`}
//                             className="px-2 py-1 text-gray-500"
//                           >
//                             ...
//                           </li>
//                         );
//                       }

//                       return visible ? (
//                         <li key={page}>
//                           <button
//                             onClick={() => setCurrentPage(page)}
//                             className={`px-3 py-1 border-r ${
//                               page === currentPage
//                                 ? "bg-blue-600 text-white"
//                                 : "hover:bg-gray-100"
//                             }`}
//                           >
//                             {page}
//                           </button>
//                         </li>
//                       ) : null;
//                     })}

//                     <li>
//                       <button
//                         onClick={() =>
//                           setCurrentPage((prev) =>
//                             Math.min(prev + 1, totalPages)
//                           )
//                         }
//                         disabled={currentPage === totalPages}
//                         className="px-3 py-1 border-l disabled:opacity-50"
//                       >
//                         Next
//                       </button>
//                     </li>
//                   </ul>
//                 </div>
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



import React, { useState, useEffect } from "react";
import Mainlayout from "../../components/Layouts/Mainlayout";
import SessionManager from "../../components/Utils/Session";
import { useNavigate } from "react-router-dom";
import ConfirmationModal from "../../Modal/ConfirmationModel";
import { FaExclamation, FaTrash, FaSearch, FaPen } from "react-icons/fa";
import ApiService from "../../Services/ApiService";
import RoutesPath from "../../Utils/RoutesPath";
import Button from "../../components/Reusable/Button";

export default function ViewTest() {
  const [tests, setTests] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTests, setSelectedTests] = useState([]);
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

  const Navigate = useNavigate();

  const fetchTests = async (term = "", page = 1) => {
    try {
      const offset = (page - 1) * limit;
      const response = await ApiService.getAllMockTest(term, limit, offset);
      setTests(response.data.mockTests);
      setTotalPages(Math.ceil((response.data.total || 0) / limit));
      setCurrentPage(page);
    } catch (error) {
      console.error("Fetching mock tests error:", error);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchTests(searchTerm.trim(), 1);
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  useEffect(() => {
    fetchTests(searchTerm.trim(), currentPage);
  }, [currentPage]);

  const handleStatusToggle = async (id, currentStatus) => {
    const newStatus = currentStatus === "active" ? "inactive" : "active";
    try {
      await ApiService.statusChange(id, newStatus);
      setTests((prev) =>
        prev.map((t) => (t._id === id ? { ...t, status: newStatus } : t))
      );
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleDelete = async (id) => {
    await ApiService.deleteMockTest({ id });
    setTests((prev) => prev.filter((t) => t._id !== id));
  };

  const handleBulkDelete = () => {
    showModal(
      <FaTrash />,
      "Are you sure you want to delete selected tests?",
      "red",
      async () => {
        await ApiService.deleteMockTest({ ids: selectedTests });
        setTests((prev) => prev.filter((t) => !selectedTests.includes(t._id)));
        setSelectedTests([]);
        setSelectAll(false);
      }
    );
  };

  const toggleCheckbox = (id) => {
    setSelectedTests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedTests([]);
      setSelectAll(false);
    } else {
      setSelectedTests(tests.map((t) => t._id));
      setSelectAll(true);
    }
  };

  const showModal = (icon, text, color, onConfirm) => {
    setModalData({ icon, text, color, onConfirm });
    setShowConfirmModal(true);
  };

  return (
    <Mainlayout>
      <div className="bg-gray-100 min-h-screen p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-lg font-bold mb-3">Mock Test</h1>

          <div className="bg-white p-4 rounded shadow space-y-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex flex-col">
                <span className="text-lg font-medium">Mock Test List</span>
                <button
                  onClick={handleBulkDelete}
                  disabled={selectedTests.length === 0}
                  className={`w-9 h-9 mt-1 text-white rounded flex items-center justify-center ${
                    selectedTests.length === 0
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
                    placeholder="Search mock test name"
                    className="border font-semibold rounded-md px-4 py-2 pr-10 focus:outline-none focus:ring-1 focus:ring-blue-300 bg-gray-100"
                  />
                  <FaSearch className="absolute right-3 top-4 text-gray-400 text-sm" />
                </div>

                <Button onClick={() => Navigate(RoutesPath.addTest)}>
                  Add Mock Test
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
                    <th className="px-4 py-2 text-left">Mock Test Name</th>
                    <th className="px-4 py-2 text-left">Current Status</th>
                    <th className="px-4 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {tests.length > 0 ? (
                    tests.map((test, index) => (
                      <tr key={test._id} className="hover:bg-gray-50">
                        <td className="px-4 py-2 text-center">
                          <input
                            type="checkbox"
                            checked={selectedTests.includes(test._id)}
                            onChange={() => toggleCheckbox(test._id)}
                          />
                        </td>
                        <td className="px-4 py-2">
                          {(currentPage - 1) * limit + index + 1}
                        </td>
                        <td className="px-4 py-2">{test.mockTestName}</td>
                        <td className="px-4 py-2">
                          <div
                            onClick={() =>
                              showModal(
                                <FaExclamation />,
                                "Are you sure you want to change the status?",
                                "orange",
                                () => handleStatusToggle(test._id, test.status)
                              )
                            }
                            className={`relative w-8 h-4 rounded-full transition-colors duration-300 cursor-pointer ${
                              test.status === "active"
                                ? "bg-blue-600"
                                : "bg-gray-300"
                            }`}
                          >
                            <div
                              className={`absolute top-[2px] h-3 w-3 bg-white rounded-full transition-all duration-300 ${
                                test.status === "active"
                                  ? "left-[18px]"
                                  : "left-[2px]"
                              }`}
                            />
                          </div>
                        </td>
                        <td className="px-4 py-3 space-x-2 w-32">
                          <button
                            onClick={() => {
                              const enrichedTest = {
                                ...test,
                                subjects: test.subjects.map((sub) => ({
                                  subject: sub,
                                  questions: test.totalQuestions || 10,
                                })),
                              };
                              Navigate(RoutesPath.editTest, {
                                state: { test: enrichedTest },
                              });
                            }}
                            className="inline-flex h-8 w-8 items-center justify-center rounded bg-green-100 text-green-700 hover:bg-green-200"
                            title="Edit"
                          >
                            <FaPen />
                          </button>

                          <button
                            onClick={() =>
                              showModal(
                                <FaTrash />,
                                "Are you sure you want to delete this test?",
                                "red",
                                () => handleDelete(test._id)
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
                        No mock tests found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination with conditional button colors */}
            {totalPages > 1 && (
              <div className="mt-4">
                <div className="flex justify-end">
                  <ul className="flex items-center gap-2 text-sm select-none">
                    <li>
                      <button
                        onClick={() =>
                          setCurrentPage((prev) => Math.max(prev - 1, 1))
                        }
                        disabled={currentPage === 1}
                        className={`px-4 py-1.5 rounded font-semibold  ${
                          currentPage === 1
                            ? "text-blue-700 "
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
                          <li
                            key={`dots-${page}`}
                            className="text-gray-400 px-2"
                          >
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
                          setCurrentPage((prev) =>
                            Math.min(prev + 1, totalPages)
                          )
                        }
                        disabled={currentPage === totalPages}
                        className={`px-3 py-1 rounded font-semibold  ${
                          currentPage === totalPages
                            ? "text-blue-700 "
                            : "text-gray-400 cursor-pointer"
                        }`}
                      >
                        Next
                      </button>
                    </li>
                  </ul>
                </div>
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

