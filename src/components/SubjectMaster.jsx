

// import React, { useState, useEffect } from "react";
// import Mainlayout from "./Layouts/Mainlayout";
// import axios from "axios";
// import SessionManager from "./Utils/Session";
// import { useNavigate } from "react-router-dom";
// import ConfirmationModal from "../Modal/ConfirmationModel";
// import { FaExclamation, FaTrash, FaSearch } from "react-icons/fa";

// function SubjectMaster() {
//   const [tests, setTests] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedClass, setSelectedClass] = useState("");
//   const [showConfirmModal, setShowConfirmModal] = useState(false);
//   const [modalData, setModalData] = useState({
//     icon: null,
//     text: "",
//     color: "orange",
//     onConfirm: () => {},
//   });

//   const Navigate = useNavigate();
//   const token = SessionManager.shared.getSessionToken();

//   const headers = {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   };

//   useEffect(() => {
//     const delayDebounce = setTimeout(() => {
//       if (searchTerm.trim() === "") {
//         fetchTests();
//       } else {
//         handleSearch();
//       }
//     }, 300);

//     return () => clearTimeout(delayDebounce);
//   }, [searchTerm]);

//   useEffect(() => {
//     fetchTests();
//   }, []);

//   const fetchTests = () => {
//     axios
//       .get("http://localhost:5000/api/mockTest/all", headers)
//       .then((response) => {
//         setTests(response.data);
//       })
//       .catch((error) => {
//         console.error("Fetching mock test error", error);
//       });
//   };

//   const handleSearch = async () => {
//     try {
//       const response = await axios.get(
//         `http://localhost:5000/api/mockTest/search?query=${searchTerm}`,
//         headers
//       );
//       setTests(response.data);
//     } catch (error) {
//       console.error("Search error:", error);
//     }
//   };

//   const handleStatusToggle = async (id, currentStatus) => {
//     const newStatus = currentStatus === "active" ? "inactive" : "active";
//     try {
//       await axios.put(
//         `http://localhost:5000/api/mockTest/${id}/status`,
//         { status: newStatus },
//         headers
//       );

//       setTests((prev) =>
//         prev.map((test) =>
//           test._id === id ? { ...test, status: newStatus } : test
//         )
//       );
//     } catch (error) {
//       console.error("Error updating status:", error);
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`http://localhost:5000/api/mockTest/${id}`, headers);
//       setTests((prev) => prev.filter((test) => test._id !== id));
//     } catch (err) {
//       console.error("Error deleting test:", err);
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
//           <h1 className="text-2xl font-semibold">Subject Master</h1>

//           <div className="bg-white p-4 rounded shadow space-y-4">
//             <h2 className="text-lg font-semibold mb-1">Subjects List</h2>

//             {/* Filter + Search + Add Subject Row */}
//             <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//               {/* Left Side: Delete + Filter By Class */}
//               <div className="flex items-center gap-2">
//                 <button className="bg-red-100 hover:bg-red-200 text-red-500 p-2 rounded-md">
//                   <FaTrash />
//                 </button>
//                 <select
//                   value={selectedClass}
//                   onChange={(e) => setSelectedClass(e.target.value)}
//                   className="border border-gray-300 text-gray-500 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-300 w-64"
//                 >
//                   <option value="">Filter By Class</option>
//                   <option value="5th">5th</option>
//                   <option value="11th">11th</option>
//                   <option value="12th">12th</option>
//                   <option value="13th">13th</option>
//                   <option value="14th">14th</option>
//                 </select>
//               </div>

//               {/* Right Side: Search and Add Button */}
//               <div className="flex items-center gap-2 ">
//                 <div className="relative">
//                   <input
//                     type="text"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     placeholder="Search"
//                     className="border font-bold rounded-md px-4 py-2 pr-10 text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-300 bg-gray-100"
//                   />
//                   <FaSearch className="absolute right-3 top-4 text-gray-400 text-sm" />
//                 </div>

//                 <button
//                   onClick={() => Navigate("/add-test")}
//                   className="flex items-center overflow-hidden rounded-md shadow-sm"
//                 >
//                   <span className="bg-[#1946B3] px-4 py-2 text-white font-semibold text-sm">
//                     Add Subject
//                   </span>
//                   <span className="bg-[#216CF3] px-3 py-2 text-white text-sm font-bold">
//                     +
//                   </span>
//                 </button>
//               </div>
//             </div>

//             {/* Table */}
//             <div className="bg-white rounded  overflow-x-auto">
//               <table className="min-w-full divide-y divide-gray-200 text-sm">
//                 <thead className="bg-blue-100">
//                   <tr>
//                     <th className="px-4 py-2 text-left">
//                       <input type="checkbox" className="form-checkbox" />
//                     </th>
//                     <th className="px-4 py-2 text-left">Sr.No</th>
//                     <th className="px-4 py-2 text-left">Subject</th>
//                     <th className="px-4 py-2 text-left">Class</th>
//                     <th className="px-4 py-2 text-left">Status</th>
//                     <th className="px-4 py-2 text-left">Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-100">
//                   {tests.length > 0 ? (
//                     tests.map((test, index) => {
//                       if (!test || !test._id || !test.status) return null;

//                       return (
//                         <tr key={test._id} className="hover:bg-gray-50">
//                           <td className="px-4 py-2">
//                             <input type="checkbox" className="form-checkbox" />
//                           </td>
//                           <td className="px-4 py-2">{index + 1}</td>
//                           <td className="px-4 py-2">{test.mockTestName}</td>
//                           <td className="px-4 py-2">{test.className}</td>

//                           <td className="px-4 py-2">
//                             <label className="inline-flex items-center cursor-pointer">
//                               <input
//                                 type="checkbox"
//                                 className="sr-only peer"
//                                 checked={test.status === "active"}
//                                 onChange={() =>
//                                   showModal(
//                                     <FaExclamation />,
//                                     "Are you sure you want to change the status?",
//                                     "orange",
//                                     () =>
//                                       handleStatusToggle(test._id, test.status)
//                                   )
//                                 }
//                               />
//                               <div className="relative w-11 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full dark:bg-gray-700 peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
//                             </label>
//                           </td>

//                           <td className="px-4 py-2 space-x-2">
//                             <button
//                               onClick={() =>
//                                 Navigate("/edit-test", { state: { test } })
//                               }
//                             >
//                               ✏️
//                             </button>

//                             <button
//                               onClick={() =>
//                                 showModal(
//                                   <FaTrash />,
//                                   "Are you sure you want to delete this test?",
//                                   "red",
//                                   () => handleDelete(test._id)
//                                 )
//                               }
//                             >
//                               🗑️
//                             </button>
//                           </td>
//                         </tr>
//                       );
//                     })
//                   ) : (
//                     <tr>
//                       <td
//                         colSpan="6"
//                         className="px-4 py-4 text-center text-gray-500"
//                       >
//                         No mock tests found.
//                       </td>
//                     </tr>
//                   )}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Confirmation Modal */}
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

// export default SubjectMaster;



import React, { useState, useEffect } from "react";
import Mainlayout from "./Layouts/Mainlayout";
import axios from "axios";
import SessionManager from "./Utils/Session";
import { useNavigate } from "react-router-dom";
import ConfirmationModal from "../Modal/ConfirmationModel";
import { FaExclamation, FaTrash, FaSearch } from "react-icons/fa";
import AddSubjectModal from "../Modal/AddSubject"; // adjust path if needed
import Button from "./Reusable/Button";

function SubjectMaster() {
  const [tests, setTests] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const [modalData, setModalData] = useState({
    icon: null,
    text: "",
    color: "orange",
    onConfirm: () => {},
  });

  const Navigate = useNavigate();
  const token = SessionManager.shared.getSessionToken();

  const headers = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchTerm.trim() === "") {
        fetchTests();
      } else {
        handleSearch();
      }
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = () => {
    axios
      .get("http://localhost:5000/api/mockTest/all", headers)
      .then((response) => {
        setTests(response.data);
      })
      .catch((error) => {
        console.error("Fetching mock test error", error);
      });
  };

  const handleSearch = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/mockTest/search?query=${searchTerm}`,
        headers
      );
      setTests(response.data);
    } catch (error) {
      console.error("Search error:", error);
    }
  };

  const handleStatusToggle = async (id, currentStatus) => {
    const newStatus = currentStatus === "active" ? "inactive" : "active";
    try {
      await axios.put(
        `http://localhost:5000/api/mockTest/${id}/status`,
        { status: newStatus },
        headers
      );

      setTests((prev) =>
        prev.map((test) =>
          test._id === id ? { ...test, status: newStatus } : test
        )
      );
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/mockTest/${id}`, headers);
      setTests((prev) => prev.filter((test) => test._id !== id));
    } catch (err) {
      console.error("Error deleting test:", err);
    }
  };

  const showModal = (icon, text, color, onConfirm) => {
    setModalData({ icon, text, color, onConfirm });
    setShowConfirmModal(true);
  };

  return (
    <>
      {showAddModal && (
        <AddSubjectModal
          onClose={() => {
            setShowAddModal(false);
            fetchTests(); // refetch list after adding subject
          }}
        />
      )}

      <Mainlayout>
        <div className="bg-gray-100 min-h-screen p-4">
          <div className="max-w-7xl mx-auto space-y-6">
            <h1 className="text-2xl font-semibold">Subject Master</h1>

            <div className="bg-white p-4 rounded shadow space-y-4">
              <h2 className="text-lg font-semibold mb-1">Subjects List</h2>

              {/* Filter + Search + Add Subject Row */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                {/* Left Side: Delete + Filter By Class */}
                <div className="flex items-center gap-2">
                  <button className="bg-red-100 hover:bg-red-200 text-red-500 p-2 rounded-md">
                    <FaTrash />
                  </button>
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="border border-gray-300 text-gray-500 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-300"
                  >
                    <option value="">Filter By Class</option>
                    <option value="5th">5th</option>
                    <option value="11th">11th</option>
                    <option value="12th">12th</option>
                    <option value="13th">13th</option>
                    <option value="14th">14th</option>
                  </select>
                </div>

                {/* Right Side: Search and Add Button */}
                <div className="flex items-center gap-2 ">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search"
                      className="border font-bold rounded-md px-4 py-2 pr-10 text-gray-800 focus:outline-none focus:ring-1 focus:ring-blue-300 bg-gray-100"
                    />
                    <FaSearch className="absolute right-3 top-4 text-gray-400 text-sm" />
                  </div>

                  <Button
                    onClick={() => setShowAddModal(true)} // 👈 go to Add-Mock-Test
                    className="ml-2" // any extra styling
                  >
                    Add Mock Test
                  </Button>
                </div>
              </div>

              {/* Table */}
              <div className="bg-white rounded  overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                  <thead className="bg-blue-100">
                    <tr>
                      <th className="px-4 py-2 text-left">
                        <input type="checkbox" className="form-checkbox" />
                      </th>
                      <th className="px-4 py-2 text-left">Sr.No</th>
                      <th className="px-4 py-2 text-left">Subject</th>
                      <th className="px-4 py-2 text-left">Class</th>
                      <th className="px-4 py-2 text-left">Status</th>
                      <th className="px-4 py-2 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {tests.length > 0 ? (
                      tests.map((test, index) => {
                        if (!test || !test._id || !test.status) return null;

                        return (
                          <tr key={test._id} className="hover:bg-gray-50">
                            <td className="px-4 py-2">
                              <input
                                type="checkbox"
                                className="form-checkbox"
                              />
                            </td>
                            <td className="px-4 py-2">{index + 1}</td>
                            <td className="px-4 py-2">{test.mockTestName}</td>
                            <td className="px-4 py-2">{test.className}</td>

                            <td className="px-4 py-2">
                              <label className="inline-flex items-center cursor-pointer">
                                <input
                                  type="checkbox"
                                  className="sr-only peer"
                                  checked={test.status === "active"}
                                  onChange={() =>
                                    showModal(
                                      <FaExclamation />,
                                      "Are you sure you want to change the status?",
                                      "orange",
                                      () =>
                                        handleStatusToggle(
                                          test._id,
                                          test.status
                                        )
                                    )
                                  }
                                />
                                <div className="relative w-11 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full dark:bg-gray-700 peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                              </label>
                            </td>

                            <td className="px-4 py-2 space-x-2">
                              <button
                                onClick={() =>
                                  Navigate("/edit-test", { state: { test } })
                                }
                              >
                                ✏️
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
                              >
                                🗑️
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td
                          colSpan="6"
                          className="px-4 py-4 text-center text-gray-500"
                        >
                          No mock tests found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Confirmation Modal */}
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
    </>
  );
}

export default SubjectMaster;
