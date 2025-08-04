




// import React, { useState, useEffect } from "react";
// import Mainlayout from "../../components/Layouts/Mainlayout";
// import SessionManager from "../../components/Utils/Session";
// import { Link, useNavigate } from "react-router-dom";
// import ConfirmationModal from "../../Modal/ConfirmationModel";
// import { FaExclamation, FaTrash, FaSearch, FaPen } from "react-icons/fa";
// import ApiService from "../../Services/ApiService";
// import RoutesPath from "../../Utils/RoutesPath";
// import Button from "../../components/Reusable/Button";
// import { toast } from "react-toastify";

// export default function ViewCoordinator() {
//   const [coordinators, setCoordinators] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCoordinators, setSelectedCoordinators] = useState([]);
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

//   const fetchCoordinators = async (term = "", page = 1) => {
//     try {
//       const offset = (page - 1) * limit;
//       const response = await ApiService.getCoordinator(term, limit, offset);
//       setCoordinators(response.data.coordinators || []);
//       setTotalPages(Math.ceil((response.data.totalCount || 0) / limit));
//       setTotalCount(response.data.totalCount || 0);
//       setCurrentPage(page);
//     } catch (error) {
//       console.error("Error fetching coordinators:", error);
//     }
//   };

//   useEffect(() => {
//     const delayDebounce = setTimeout(() => {
//       fetchCoordinators(searchTerm.trim(), 1);
//     }, 300);
//     return () => clearTimeout(delayDebounce);
//   }, [searchTerm]);

//   useEffect(() => {
//     fetchCoordinators(searchTerm.trim(), currentPage);
//   }, [currentPage]);

//   const handleDelete = async (id) => {
//     try {
//       await ApiService.coordinatorDelete({ _id: id }); // ✅ Corrected
//       setCoordinators((prev) => prev.filter((c) => c._id !== id));
//     } catch (error) {
//       console.error("Delete error:", error);
//     }
//   };

//   const handleBulkDelete = () => {
//     showModal(
//       <FaTrash />,
//       "Are you sure you want to delete selected coordinators?",
//       "red",
//       async () => {
//         await ApiService.coordinatorDelete({ _id: selectedCoordinators });
//         setCoordinators((prev) =>
//           prev.filter((c) => !selectedCoordinators.includes(c._id))
//         );
//         setSelectedCoordinators([]);
//         setSelectAll(false);
//       }
//     );
//   };

//   const toggleCheckbox = (id) => {
//     setSelectedCoordinators((prev) =>
//       prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
//     );
//   };

//   const toggleSelectAll = () => {
//     if (selectAll) {
//       setSelectedCoordinators([]);
//       setSelectAll(false);
//     } else {
//       setSelectedCoordinators(coordinators.map((c) => c._id));
//       setSelectAll(true);
//     }
//   };

//   const showModal = (icon, text, color, onConfirm) => {
//     setModalData({ icon, text, color, onConfirm });
//     setShowConfirmModal(true);
//   };
//   const handleStatusToggle = async (id, currentStatus) => {
//     const newStatus = currentStatus === "active" ? "inactive" : "active";
//     try {
//       await ApiService.CoordinatorStatus(id, newStatus);
//       setCoordinators((prev) =>
//         prev.map((c) => (c._id === id ? { ...c, status: newStatus } : c))
//       );
//     } catch (error) {
//       toast.error("Failed to update coordinator status");
//     }
//   };

//   return (
//     <Mainlayout>
//       <div className="bg-gray-100 min-h-screen p-6">
//         <div className="max-w-7xl mx-auto">
//           <div className="flex items-center justify-between mb-3">
//             <h1 className="text-lg font-bold">Coordinators</h1>
//             <span className="font-medium text-sm">
//               <Link to={RoutesPath.login}>Dashboard</Link> &gt;{" "}
//               <Link
//                 to={RoutesPath.viewCoordinator}
//                 className="text-blue-800 hover:text-blue-700"
//               >
//                 Coordinators List
//               </Link>
//             </span>
//           </div>

//           <div className="bg-white p-4 rounded shadow space-y-4">
//             <div className="flex flex-wrap md:flex-row md:items-center md:justify-between gap-4">
//               <div className="flex flex-col">
//                 <span className="text-lg font-medium">Coordinators List</span>
//                 <button
//                   onClick={handleBulkDelete}
//                   disabled={selectedCoordinators.length === 0}
//                   className={`w-9 h-9 mt-1 text-white rounded flex items-center justify-center ${
//                     selectedCoordinators.length === 0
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
//                     placeholder="Search Coordinators"
//                     className="border font-semibold rounded-md px-4 py-2 pr-10 focus:outline-none bg-gray-100"
//                   />
//                   <FaSearch className="absolute right-3 top-4 text-gray-400 text-sm" />
//                 </div>
//                 <Button onClick={() => navigate(RoutesPath.addCoordinator)}>
//                   Add Coordinators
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
//                     <th className="px-8 py-2 whitespace-nowrap">Sr No.</th>
//                     <th className="px-8 py-2 whitespace-nowrap">
//                       Coordinators Name
//                     </th>
//                     <th className="px-8 py-2 whitespace-nowrap">
//                       Coordinators Email ID
//                     </th>
//                     <th className="px-8 py-2 whitespace-nowrap">
//                       View Details
//                     </th>
//                     <th className="px-8 py-2 whitespace-nowrap">
//                       Current Status
//                     </th>
//                     <th className="px-8 py-2 whitespace-nowrap">
//                       Withdraw Request
//                     </th>
//                     <th className="px-8 py-2 whitespace-nowrap">
//                       Update Commission
//                     </th>
//                     <th className="px-8 py-2 whitespace-nowrap">Action</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-300">
//                   {coordinators.length > 0 ? (
//                     coordinators.map((coordinator, index) => (
//                       <tr key={coordinator._id}>
//                         <td className="px-8 py-2 text-center ">
//                           <input
//                             type="checkbox"
//                             checked={selectedCoordinators.includes(
//                               coordinator._id
//                             )}
//                             onChange={() => toggleCheckbox(coordinator._id)}
//                           />
//                         </td>
//                         <td className="px-8 py-2">
//                           {(currentPage - 1) * limit + index + 1}
//                         </td>
//                         <td className="px-8 py-2">{coordinator.name}</td>
//                         <td className="px-8 py-2">{coordinator.emailId}</td>
//                         <td className="px-8 py-2">
//                           <Link
//                             to={`/coordinator/view/${coordinator._id}`}
//                             className="text-blue-600"
//                           >
//                             View
//                           </Link>
//                         </td>
//                         <td className="px-8 py-2">
//                           <div
//                             onClick={() =>
//                               showModal(
//                                 <FaExclamation />,
//                                 "Are you sure you want to change the status?",
//                                 "orange",
//                                 () =>
//                                   handleStatusToggle(
//                                     coordinator._id,
//                                     coordinator.status
//                                   )
//                               )
//                             }
//                             className={`relative w-8 h-4 rounded-full transition-colors duration-300 cursor-pointer ${
//                               coordinator.status === "active"
//                                 ? "bg-blue-600"
//                                 : "bg-gray-300"
//                             }`}
//                           >
//                             <div
//                               className={`absolute top-[1.75px] h-3 w-3 bg-white rounded-full transition-all duration-300 ${
//                                 coordinator.status === "active"
//                                   ? "left-[18px]"
//                                   : "left-[2px]"
//                               }`}
//                             />
//                           </div>
//                         </td>

//                         <td className="px-8 py-2">
//                           <Link
//                             to={`/coordinator/request/${coordinator._id}`}
//                             className="text-blue-600"
//                           >
//                             Request
//                           </Link>
//                         </td>
//                         <td className="px-8 py-2">
//                           <Link
//                             to={`/coordinator/update/${coordinator._id}`}
//                             className="text-blue-600"
//                           >
//                             Update
//                           </Link>
//                         </td>
//                         <td className="px-8 py-2 space-x-2 whitespace-nowrap">
//                           <button
//                             onClick={() =>
//                               navigate(RoutesPath.editCoordinator, {
//                                 state: { editData: coordinator }, // ✅ correct key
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
//                                 "Are you sure you want to delete this coordinator?",
//                                 "red",
//                                 () => handleDelete(coordinator._id)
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
//                         colSpan="9"
//                         className="px-4 py-4 text-center text-gray-500"
//                       >
//                         No coordinators found.
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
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
import { Link, useNavigate } from "react-router-dom";
import ConfirmationModal from "../../Modal/ConfirmationModel";
import { FaExclamation, FaTrash, FaSearch, FaPen } from "react-icons/fa";
import ApiService from "../../Services/ApiService";
import RoutesPath from "../../Utils/RoutesPath";
import Button from "../../components/Reusable/Button";
import { toast } from "react-toastify";

export default function ViewCoordinator() {
  const [coordinators, setCoordinators] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCoordinators, setSelectedCoordinators] = useState([]);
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

  const fetchCoordinators = async (term = "", page = 1) => {
    try {
      const offset = (page - 1) * limit;
      const response = await ApiService.getCoordinator(term, limit, offset);
      setCoordinators(response.data.coordinators || []);
      setTotalPages(Math.ceil((response.data.total || 0) / limit));
      setTotalCount(response.data.total || 0);

      setCurrentPage(page);
    } catch (error) {
      console.error("Error fetching coordinators:", error);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchCoordinators(searchTerm.trim(), 1);
    }, 300);
    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  useEffect(() => {
    fetchCoordinators(searchTerm.trim(), currentPage);
  }, [currentPage]);

  const handleDelete = async (id) => {
    try {
      await ApiService.coordinatorDelete({ _id: id }); // ✅ Corrected
      setCoordinators((prev) => prev.filter((c) => c._id !== id));
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const handleBulkDelete = () => {
    showModal(
      <FaTrash />,
      "Are you sure you want to delete selected coordinators?",
      "red",
      async () => {
        await ApiService.coordinatorDelete({ _id: selectedCoordinators });
        setCoordinators((prev) =>
          prev.filter((c) => !selectedCoordinators.includes(c._id))
        );
        setSelectedCoordinators([]);
        setSelectAll(false);
      }
    );
  };

  const toggleCheckbox = (id) => {
    setSelectedCoordinators((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedCoordinators([]);
      setSelectAll(false);
    } else {
      setSelectedCoordinators(coordinators.map((c) => c._id));
      setSelectAll(true);
    }
  };

  const showModal = (icon, text, color, onConfirm) => {
    setModalData({ icon, text, color, onConfirm });
    setShowConfirmModal(true);
  };
  const handleStatusToggle = async (id, currentStatus) => {
    const newStatus = currentStatus === "active" ? "inactive" : "active";
    try {
      await ApiService.CoordinatorStatus(id, newStatus);
      setCoordinators((prev) =>
        prev.map((c) => (c._id === id ? { ...c, status: newStatus } : c))
      );
    } catch (error) {
      toast.error("Failed to update coordinator status");
    }
  };

  return (
    <Mainlayout>
      <div className="bg-gray-100 min-h-screen p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-lg font-bold">Coordinators</h1>
            <span className="font-medium text-sm">
              <Link to={RoutesPath.login}>Dashboard</Link> &gt;{" "}
              <Link
                to={RoutesPath.viewCoordinator}
                className="text-blue-800 hover:text-blue-700"
              >
                Coordinators List
              </Link>
            </span>
          </div>

          <div className="bg-white p-4 rounded shadow space-y-4">
            <div className="flex flex-wrap md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex flex-col">
                <span className="text-lg font-medium">Coordinators List</span>
                <button
                  onClick={handleBulkDelete}
                  disabled={selectedCoordinators.length === 0}
                  className={`w-9 h-9 mt-1 text-white rounded flex items-center justify-center ${
                    selectedCoordinators.length === 0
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
                    placeholder="Search Coordinators"
                    className="border font-semibold rounded-md px-4 py-2 pr-10 focus:outline-none bg-gray-100"
                  />
                  <FaSearch className="absolute right-3 top-4 text-gray-400 text-sm" />
                </div>
                <Button onClick={() => navigate(RoutesPath.addCoordinator)}>
                  Add Coordinators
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
                    <th className="px-8 py-2 whitespace-nowrap">Sr No.</th>
                    <th className="px-8 py-2 whitespace-nowrap">
                      Coordinators Name
                    </th>
                    <th className="px-8 py-2 whitespace-nowrap">
                      Coordinators Email ID
                    </th>
                    <th className="px-8 py-2 whitespace-nowrap">
                      View Details
                    </th>
                    <th className="px-8 py-2 whitespace-nowrap">
                      Current Status
                    </th>
                    <th className="px-8 py-2 whitespace-nowrap">
                      Withdraw Request
                    </th>
                    <th className="px-8 py-2 whitespace-nowrap">
                      Update Commission
                    </th>
                    <th className="px-8 py-2 whitespace-nowrap">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-300">
                  {coordinators.length > 0 ? (
                    coordinators.map((coordinator, index) => (
                      <tr key={coordinator._id}>
                        <td className="px-8 py-2 text-center ">
                          <input
                            type="checkbox"
                            checked={selectedCoordinators.includes(
                              coordinator._id
                            )}
                            onChange={() => toggleCheckbox(coordinator._id)}
                          />
                        </td>
                        <td className="px-8 py-2">
                          {(currentPage - 1) * limit + index + 1}
                        </td>
                        <td className="px-8 py-2">{coordinator.name}</td>
                        <td className="px-8 py-2">{coordinator.emailId}</td>
                        <td className="px-8 py-2">
                          <Link
                            to={`/coordinator/view/${coordinator._id}`}
                            className="text-blue-600"
                          >
                            View
                          </Link>
                        </td>
                        <td className="px-8 py-2">
                          <div
                            onClick={() =>
                              showModal(
                                <FaExclamation />,
                                "Are you sure you want to change the status?",
                                "orange",
                                () =>
                                  handleStatusToggle(
                                    coordinator._id,
                                    coordinator.status
                                  )
                              )
                            }
                            className={`relative w-8 h-4 rounded-full transition-colors duration-300 cursor-pointer ${
                              coordinator.status === "active"
                                ? "bg-blue-600"
                                : "bg-gray-300"
                            }`}
                          >
                            <div
                              className={`absolute top-[1.75px] h-3 w-3 bg-white rounded-full transition-all duration-300 ${
                                coordinator.status === "active"
                                  ? "left-[18px]"
                                  : "left-[2px]"
                              }`}
                            />
                          </div>
                        </td>

                        <td className="px-8 py-2">
                          <Link
                            to={`/coordinator/request/${coordinator._id}`}
                            className="text-blue-600"
                          >
                            Request
                          </Link>
                        </td>
                        <td className="px-8 py-2">
                          <Link
                            to={`/coordinator/update/${coordinator._id}`}
                            className="text-blue-600"
                          >
                            Update
                          </Link>
                        </td>
                        <td className="px-8 py-2 space-x-2 whitespace-nowrap">
                          <button
                            onClick={() =>
                              navigate(RoutesPath.editCoordinator, {
                                state: { editData: coordinator }, // ✅ correct key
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
                                "Are you sure you want to delete this coordinator?",
                                "red",
                                () => handleDelete(coordinator._id)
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
                        colSpan="9"
                        className="px-4 py-4 text-center text-gray-500"
                      >
                        No coordinators found.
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
