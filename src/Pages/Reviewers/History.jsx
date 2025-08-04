


// import React, { useState } from "react";
// import Mainlayout from "../../components/Layouts/Mainlayout";
// import Select from "react-select";
// import { FaTrashAlt } from "react-icons/fa";

// const History = () => {
//   const [fromDate, setFromDate] = useState("");
//   const [toDate, setToDate] = useState("");
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [selectedMedium, setSelectedMedium] = useState(null);
//   const [selectedSubject, setSelectedSubject] = useState(null);
//   const [selectedStatus, setSelectedStatus] = useState(null);

//   // Options for react-select
//   const classOptions = [
//     { value: "9th", label: "9th" },
//     { value: "11th", label: "11th" },
//   ];

//   const mediumOptions = [
//     { value: "English", label: "English" },
//     { value: "Semi English", label: "Semi English" },
//   ];

//   const subjectOptions = [
//     { value: "Science", label: "Science" },
//     { value: "English", label: "English" },
//   ];

//   const statusOptions = [
//     { value: "Approved", label: "Approved" },
//     { value: "Pending", label: "Pending" },
//     { value: "Rejected", label: "Rejected" },
//   ];

//   const data = [
//     {
//       id: 1,
//       date: "28/03/2025",
//       class: "9th",
//       medium: "Semi English",
//       subject: "Science",
//       questionType: "Comprehensive",
//       question: "Which of the following is an example of a...",
//       updatedBy: "rishikesh304@gmail.com",
//       status: "Approved",
//       action: "View",
//     },
//     {
//       id: 2,
//       date: "28/03/2025",
//       class: "11th",
//       medium: "English",
//       subject: "English",
//       questionType: "Comprehensive",
//       question: "My grandmother and I were good friends. My...",
//       updatedBy: "suman.vyasi2@gmail.com",
//       status: "Approved",
//       action: "View",
//     },
//     {
//       id: 3,
//       date: "28/03/2025",
//       class: "11th",
//       medium: "English",
//       subject: "English",
//       questionType: "Comprehensive",
//       question: "A healthy diet combined with regular exercise L.",
//       updatedBy: "suman.vyasi2@gmail.com",
//       status: "Approved",
//       action: "View",
//     },
//     {
//       id: 4,
//       date: "28/03/2025",
//       class: "11th",
//       medium: "English",
//       subject: "English",
//       questionType: "Poem",
//       question: "A Thing of Beauty by John KeatsA",
//       updatedBy: "suman.vyasi2@gmail.com",
//       status: "Approved",
//       action: "View",
//     },
//   ];

//   // Custom styles for react-select
//   const customStyles = {
//     control: (provided) => ({
//       ...provided,
//       minHeight: "32px",
//       height: "32px",
//       fontSize: "14px",
//       borderColor: "#d1d5db",
//       "&:hover": {
//         borderColor: "#9ca3af",
//       },
//       boxShadow: provided.isFocused ? "0 0 0 1px #3b82f6" : provided.boxShadow,
//     }),
//     option: (provided) => ({
//       ...provided,
//       fontSize: "14px",
//       padding: "8px 12px",
//     }),
//     dropdownIndicator: (provided) => ({
//       ...provided,
//       padding: "4px",
//     }),
//     indicatorSeparator: () => ({
//       display: "none",
//     }),
//     valueContainer: (provided) => ({
//       ...provided,
//       padding: "0 8px",
//       height: "32px",
//     }),
//     singleValue: (provided) => ({
//       ...provided,
//       fontSize: "14px",
//     }),
//   };

//   return (
//     <Mainlayout>
//       {/* The main content area with a uniform background color */}
//       <div className="p-6 bg-white min-h-screen">
//         <h2 className="text-xl font-semibold mb-6 text-gray-700">HISTORY</h2>

//         {/* Filters and Actions section */}
//         <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4 mb-6">
//           {/* Multiple Delete Button (now correctly placed) */}
//           <button className="flex items-center justify-center bg-white border border-red-300 text-red-500 w-8 h-8 rounded-md hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 shadow-sm">
//             <FaTrashAlt />
//           </button>

//           {/* Date Filters */}
//           <div className="flex items-center space-x-2 w-full lg:w-auto">
//             <input
//               type="date"
//               value={fromDate}
//               onChange={(e) => setFromDate(e.target.value)}
//               className="border border-gray-300 rounded px-2 py-1 text-sm w-full lg:w-auto focus:ring-blue-500 focus:border-blue-500 h-8"
//             />
//             <span className="text-gray-500">To</span>
//             <input
//               type="date"
//               value={toDate}
//               onChange={(e) => setToDate(e.target.value)}
//               className="border border-gray-300 rounded px-2 py-1 text-sm w-full lg:w-auto focus:ring-blue-500 focus:border-blue-500 h-8"
//             />
//           </div>

//           {/* Other Filter Dropdowns */}
//           <div className="flex-grow grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//             <Select
//               options={classOptions}
//               value={selectedClass}
//               onChange={setSelectedClass}
//               placeholder="Class"
//               styles={customStyles}
//               isClearable
//             />
//             <Select
//               options={mediumOptions}
//               value={selectedMedium}
//               onChange={setSelectedMedium}
//               placeholder="Medium"
//               styles={customStyles}
//               isClearable
//             />
//             <Select
//               options={subjectOptions}
//               value={selectedSubject}
//               onChange={setSelectedSubject}
//               placeholder="Subject"
//               styles={customStyles}
//               isClearable
//             />
//             <Select
//               options={statusOptions}
//               value={selectedStatus}
//               onChange={setSelectedStatus}
//               placeholder="Status"
//               styles={customStyles}
//               isClearable
//             />
//           </div>

//           {/* Export Button */}
//           <div className="flex-shrink-0">
//             <button className="bg-blue-600 text-white px-4 py-1.5 text-sm rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-sm h-8">
//               Export
//             </button>
//           </div>
//         </div>

//         {/* Table */}
//         <div className="overflow-x-auto border border-gray-200 rounded-md shadow-sm">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th
//                   scope="col"
//                   className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                 >
//                   <input
//                     type="checkbox"
//                     className="form-checkbox h-4 w-4 text-blue-600 transition duration-150 ease-in-out border-gray-300 rounded"
//                   />
//                 </th>
//                 <th
//                   scope="col"
//                   className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                 >
//                   Sr No.
//                 </th>
//                 <th
//                   scope="col"
//                   className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                 >
//                   Date
//                 </th>
//                 <th
//                   scope="col"
//                   className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                 >
//                   Class
//                 </th>
//                 <th
//                   scope="col"
//                   className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                 >
//                   Medium
//                 </th>
//                 <th
//                   scope="col"
//                   className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                 >
//                   Subject
//                 </th>
//                 <th
//                   scope="col"
//                   className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                 >
//                   Question Type
//                 </th>
//                 <th
//                   scope="col"
//                   className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                 >
//                   Questions
//                 </th>
//                 <th
//                   scope="col"
//                   className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                 >
//                   Updated by
//                 </th>
//                 <th
//                   scope="col"
//                   className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                 >
//                   Status
//                 </th>
//                 <th
//                   scope="col"
//                   className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                 >
//                   Action
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               {data.map((row) => (
//                 <tr key={row.id} className="hover:bg-gray-50">
//                   <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-500">
//                     <input
//                       type="checkbox"
//                       className="form-checkbox h-4 w-4 text-blue-600 transition duration-150 ease-in-out border-gray-300 rounded"
//                     />
//                   </td>
//                   <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-500">
//                     {row.id}
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                     {row.date}
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                     {row.class}
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                     {row.medium}
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                     {row.subject}
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                     {row.questionType}
//                   </td>
//                   <td className="px-6 py-4 text-sm text-gray-500 max-w-xs">
//                     <p className="truncate">{row.question}</p>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                     {row.updatedBy}
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap">
//                     <span
//                       className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
//                         row.status === "Approved"
//                           ? "bg-green-100 text-green-800"
//                           : row.status === "Pending"
//                           ? "bg-yellow-100 text-yellow-800"
//                           : "bg-red-100 text-red-800"
//                       }`}
//                     >
//                       {row.status}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                     <button className="text-blue-600 hover:text-blue-900">
//                       {row.action}
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </Mainlayout>
//   );
// };

// export default History;



import React, { useState } from "react";
import Mainlayout from "../../components/Layouts/Mainlayout";
import Select from "react-select";
import { FaTrashAlt, FaBars } from "react-icons/fa";

const History = () => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedMedium, setSelectedMedium] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [selectAll, setSelectAll] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);

  // Options for react-select
  const classOptions = [
    { value: "9th", label: "9th" },
    { value: "11th", label: "11th" },
  ];

  const mediumOptions = [
    { value: "English", label: "English" },
    { value: "Semi English", label: "Semi English" },
  ];

  const subjectOptions = [
    { value: "Science", label: "Science" },
    { value: "English", label: "English" },
  ];

  const statusOptions = [
    { value: "Approved", label: "Approved" },
    { value: "Pending", label: "Pending" },
    { value: "Rejected", label: "Rejected" },
  ];

  const data = [
    {
      id: 1,
      date: "28/03/2025",
      class: "9th",
      medium: "Semi English",
      subject: "Science",
      questionType: "Comprehensive",
      question: "Which of the following is an example of a...",
      updatedBy: "rishikesh304@gmail.com",
      status: "Approved",
      action: "View",
    },
    {
      id: 2,
      date: "28/03/2025",
      class: "11th",
      medium: "English",
      subject: "English",
      questionType: "Comprehensive",
      question: "My grandmother and I were good friends. My...",
      updatedBy: "suman.vyasi2@gmail.com",
      status: "Approved",
      action: "View",
    },
    {
      id: 3,
      date: "28/03/2025",
      class: "11th",
      medium: "English",
      subject: "English",
      questionType: "Comprehensive",
      question: "A healthy diet combined with regular exercise L.",
      updatedBy: "suman.vyasi2@gmail.com",
      status: "Approved",
      action: "View",
    },
    {
      id: 4,
      date: "28/03/2025",
      class: "11th",
      medium: "English",
      subject: "English",
      questionType: "Poem",
      question: "A Thing of Beauty by John KeatsA",
      updatedBy: "suman.vyasi2@gmail.com",
      status: "Approved",
      action: "View",
    },
  ];

  // Logic for checkbox selection
  const toggleCheckbox = (id) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedItems([]);
    } else {
      setSelectedItems(data.map((item) => item.id));
    }
    setSelectAll(!selectAll);
  };

  // Custom styles for react-select to match the new UI
  const customStyles = {
    control: (provided) => ({
      ...provided,
      minHeight: "38px", // Adjusted height
      height: "38px",
      fontSize: "14px",
      borderColor: "#d1d5db",
      borderRadius: "0.5rem", // Rounded corners
      boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
      "&:hover": {
        borderColor: "#9ca3af",
      },
      "&:focus": {
        borderColor: "#3b82f6",
        boxShadow: "0 0 0 1px #3b82f6",
      },
    }),
    option: (provided) => ({
      ...provided,
      fontSize: "14px",
      padding: "8px 12px",
    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      padding: "4px",
    }),
    indicatorSeparator: () => ({
      display: "none",
    }),
    valueContainer: (provided) => ({
      ...provided,
      padding: "0 8px",
      height: "38px",
    }),
    singleValue: (provided) => ({
      ...provided,
      fontSize: "14px",
    }),
  };

  return (
    <Mainlayout>
      <div className="bg-gray-50 min-h-screen p-6 font-sans">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-800">HISTORY</h1>
          </div>

          {/* Main Content Card for filters and table */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 space-y-6">
            {/* Filters and Actions section */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Multiple Delete Button */}
              <button
                // Add a disabled state based on selectedItems
                disabled={selectedItems.length === 0}
                className={`flex items-center justify-center h-10 w-10 text-white rounded transition-colors duration-200 ${
                  selectedItems.length === 0
                    ? "bg-red-200 cursor-not-allowed"
                    : "bg-red-600 hover:bg-red-700"
                }`}
                title="Delete selected"
              >
                <FaTrashAlt />
              </button>

              <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4 flex-1">
                {/* Date Range Filters */}
                <div className="flex items-center space-x-2 w-full md:w-auto">
                  <span className="text-sm text-gray-700 font-medium">
                    Date:
                  </span>
                  <input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="border border-gray-300 rounded-md px-2 py-1 text-sm w-full h-10 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                  />
                  <span className="text-gray-500 text-sm">To</span>
                  <input
                    type="date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="border border-gray-300 rounded-md px-2 py-1 text-sm w-full h-10 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
                  />
                </div>

                {/* Select Dropdowns */}
                <div className="flex-grow grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Select
                    options={classOptions}
                    value={selectedClass}
                    onChange={setSelectedClass}
                    placeholder="Class"
                    styles={customStyles}
                    isClearable
                  />
                  <Select
                    options={mediumOptions}
                    value={selectedMedium}
                    onChange={setSelectedMedium}
                    placeholder="Medium"
                    styles={customStyles}
                    isClearable
                  />
                  <Select
                    options={subjectOptions}
                    value={selectedSubject}
                    onChange={setSelectedSubject}
                    placeholder="Subject"
                    styles={customStyles}
                    isClearable
                  />
                  <Select
                    options={statusOptions}
                    value={selectedStatus}
                    onChange={setSelectedStatus}
                    placeholder="Status"
                    styles={customStyles}
                    isClearable
                  />
                </div>
              </div>

              {/* Export Button with icon */}
              <div className="flex-shrink-0">
                <button className="bg-blue-600 text-white px-4 py-2 text-sm rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-sm h-10 flex items-center space-x-2">
                  <span>Export</span>
                  <FaBars />
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-3 py-3 text-left w-12">
                      <input
                        type="checkbox"
                        checked={selectAll}
                        onChange={toggleSelectAll}
                        className="form-checkbox h-4 w-4 text-blue-600 transition duration-150 ease-in-out border-gray-300 rounded"
                      />
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                    >
                      Sr No.
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                    >
                      Date
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                    >
                      Class
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                    >
                      Medium
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                    >
                      Subject
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                    >
                      Question Type
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                    >
                      Questions
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                    >
                      Updated by
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                    >
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider"
                    >
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {data.map((row) => (
                    <tr
                      key={row.id}
                      className="hover:bg-gray-50 transition-colors duration-150"
                    >
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-500">
                        <input
                          type="checkbox"
                          checked={selectedItems.includes(row.id)}
                          onChange={() => toggleCheckbox(row.id)}
                          className="form-checkbox h-4 w-4 text-blue-600 transition duration-150 ease-in-out border-gray-300 rounded"
                        />
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-500">
                        {row.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {row.date}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {row.class}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {row.medium}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {row.subject}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {row.questionType}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 max-w-xs">
                        <p className="truncate">{row.question}</p>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {row.updatedBy}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            row.status === "Approved"
                              ? "bg-green-100 text-green-800"
                              : row.status === "Pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button className="text-blue-600 hover:text-blue-900 font-semibold">
                          {row.action}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Mainlayout>
  );
};

export default History;