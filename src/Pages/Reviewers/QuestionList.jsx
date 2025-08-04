// import React, { useState, useEffect } from "react";
// import noDataImg from "../../assets/images/reviewerpopup.png"; // your uploaded image path
// import Select from "react-select";
// import Mainlayout from "../../components/Layouts/Mainlayout";

// const QuestionList = () => {
//   const [classList, setClassList] = useState([]);
//   const [subjectList, setSubjectList] = useState([]);
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [selectedSubject, setSelectedSubject] = useState(null);
//   const [selectedMedium, setSelectedMedium] = useState(null);

//   // Static mediums
//   const mediumOptions = [
//     { value: "English", label: "English" },
//     { value: "Hindi", label: "Hindi" },
//     { value: "Marathi", label: "Marathi" },
//   ];

//   // Simulated class list
//   useEffect(() => {
//     const fetchClasses = async () => {
//       // Replace this with actual API call if needed
//       const fakeClasses = [
//         { _id: "class-1", class: "Class 10" },
//         { _id: "class-2", class: "Class 11" },
//         { _id: "class-3", class: "Class 12" },
//       ];
//       setClassList(fakeClasses);
//     };

//     fetchClasses();
//   }, []);

//   // Simulated subjects by class
//   const subjectMap = {
//     "class-1": [
//       { _id: "sub-1", subject: "Maths" },
//       { _id: "sub-2", subject: "Science" },
//     ],
//     "class-2": [
//       { _id: "sub-3", subject: "Physics" },
//       { _id: "sub-4", subject: "Chemistry" },
//     ],
//     "class-3": [
//       { _id: "sub-5", subject: "Biology" },
//       { _id: "sub-6", subject: "History" },
//     ],
//   };

//   // Update subjects when class changes
//   useEffect(() => {
//     if (selectedClass) {
//       const subjects = subjectMap[selectedClass.value] || [];
//       setSubjectList(subjects);
//       setSelectedSubject(null); // reset subject if class changes
//     }
//   }, [selectedClass]);

//   // You can replace this with actual API fetch based on selected class
//   // const getSubjectsByClass = async (classId) => { ... }

//   // Simulated data for display - currently empty
//   const questionData = [];

//   return (
//     <Mainlayout>
//       <div className="p-6">
//         <div className="text-xl font-semibold mb-4">Question Bank Review</div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
//           {/* Class Select */}
//           <Select
//             placeholder="Class"
//             options={classList.map((cls) => ({
//               value: cls._id,
//               label: cls.class,
//             }))}
//             value={selectedClass}
//             onChange={(option) => setSelectedClass(option)}
//             classNames={{
//               control: () => "rounded-md border border-gray-300",
//               option: ({ isFocused, isSelected }) =>
//                 `cursor-pointer px-3 py-2 ${
//                   isSelected
//                     ? "!bg-gray-700 !text-white"
//                     : isFocused
//                     ? "!bg-gray-200"
//                     : "!bg-white"
//                 }`,
//             }}
//           />

//           {/* Subject Select */}
//           <Select
//             placeholder="Subject"
//             options={subjectList.map((sub) => ({
//               value: sub._id,
//               label: sub.subject,
//             }))}
//             value={selectedSubject}
//             onChange={(option) => setSelectedSubject(option)}
//             isDisabled={!selectedClass}
//             classNames={{
//               control: () => "rounded-md border border-gray-300",
//               option: ({ isFocused, isSelected }) =>
//                 `cursor-pointer px-3 py-2 ${
//                   isSelected
//                     ? "!bg-gray-700 !text-white"
//                     : isFocused
//                     ? "!bg-gray-200"
//                     : "!bg-white"
//                 }`,
//             }}
//           />

//           {/* Medium Select */}
//           <Select
//             placeholder="Medium"
//             options={mediumOptions}
//             value={selectedMedium}
//             onChange={(option) => setSelectedMedium(option)}
//             classNames={{
//               control: () => "rounded-md border border-gray-300",
//               option: ({ isFocused, isSelected }) =>
//                 `cursor-pointer px-3 py-2 ${
//                   isSelected
//                     ? "!bg-gray-700 !text-white"
//                     : isFocused
//                     ? "!bg-gray-200"
//                     : "!bg-white"
//                 }`,
//             }}
//           />
//         </div>

//         {/* No data section */}
//         {questionData.length === 0 ? (
//           <div className="flex flex-col items-center justify-center min-h-[40vh]">
//             <img
//               src={noDataImg}
//               alt="No data"
//               className="w-40 md:w-52 opacity-80"
//             />
//             <p className="text-gray-500 mt-4 text-lg font-medium">
//               No Questions Found
//             </p>
//           </div>
//         ) : (
//           <div>{/* Render table or list here */}</div>
//         )}
//       </div>
//     </Mainlayout>
//   );
// };

// export default QuestionList;
// =================================================================================

// import React, { useState, useEffect } from "react";
// import Select from "react-select";
// import noDataImg from "../../assets/images/reviewerpopup.png"; // adjust path
// import Mainlayout from "../../components/Layouts/Mainlayout";
// import { Link} from "react-router-dom";
// import RoutesPath from "../../Utils/RoutesPath";

// // Dummy class & subject data
// const classOptions = [
//   { value: "class6", label: "Class 6" },
//   { value: "class7", label: "Class 7" },
//   { value: "class8", label: "Class 8" },
// ];

// const subjectOptionsMap = {
//   class6: [
//     { value: "math", label: "Mathematics" },
//     { value: "english", label: "English" },
//   ],
//   class7: [
//     { value: "science", label: "Science" },
//     { value: "sst", label: "Social Studies" },
//   ],
//   class8: [
//     { value: "hindi", label: "Hindi" },
//     { value: "computer", label: "Computer" },
//   ],
// };

// const mediumOptions = [
//   { value: "english", label: "English" },
//   { value: "hindi", label: "Hindi" },
// ];

// const QuestionList = () => {
//   const [selectedClass, setSelectedClass] = useState(null);
//   const [selectedSubject, setSelectedSubject] = useState(null);
//   const [selectedMedium, setSelectedMedium] = useState(null);
//   const [subjectOptions, setSubjectOptions] = useState([]);

//   const questionData = []; // Static no data for now

//   useEffect(() => {
//     if (selectedClass) {
//       setSubjectOptions(subjectOptionsMap[selectedClass.value] || []);
//       setSelectedSubject(null); // reset when class changes
//     } else {
//       setSubjectOptions([]);
//     }
//   }, [selectedClass]);

//   return (
//     <Mainlayout>
//       <div className="px-6 py-4">
//         <div className="bg-gray-100 h-12 w-full  flex items-center justify-between font-bold text-lg">
//           Question Bank Review
//           <span className="font-medium text-sm">
//             <Link to={RoutesPath.login}>Dashboard</Link> &gt;{" "}
//             <Link
//               to={RoutesPath.questionList}
//               className="text-blue-800 hover:text-blue-700"
//             >
//               Question bank reviwer
//             </Link>
//           </span>
//         </div>

//         <div className="bg-white rounded-md shadow-sm p-6">
//           <h3 className="text-lg font-semibold text-gray-700 mb-4">
//             Question Paper
//           </h3>

//           {/* Dropdowns */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
//             <Select
//               options={classOptions}
//               value={selectedClass}
//               onChange={setSelectedClass}
//               placeholder="Class"
//             />
//             <Select
//               options={subjectOptions}
//               value={selectedSubject}
//               onChange={setSelectedSubject}
//               placeholder="Subject"
//             //   isDisabled={!selectedClass}
//             />
//             <Select
//               options={mediumOptions}
//               value={selectedMedium}
//               onChange={setSelectedMedium}
//               placeholder="Medium"
//             />
//           </div>

//           {/* No Data */}
//           {questionData.length === 0 && (
//             <div className="flex flex-col items-center justify-center min-h-[40vh] opacity-90">
//               <img
//                 src={noDataImg}
//                 alt="No data"
//                 className="w-48 md:w-56 mb-4"
//               />
              
//             </div>
//           )}
//         </div>
//       </div>
//     </Mainlayout>
//   );
// };

// export default QuestionList;


import React, { useState, useEffect } from "react";
import Select from "react-select";
import noDataImg from "../../assets/images/reviewerpopup.png"; // adjust path
import Mainlayout from "../../components/Layouts/Mainlayout";
import { Link } from "react-router-dom";
import RoutesPath from "../../Utils/RoutesPath";
import { MdOutlineEdit } from "react-icons/md";
import { AiOutlineCheck } from "react-icons/ai"; // Tick/Approve icon

// Dummy class & subject data
const classOptions = [
  { value: "11th", label: "11th" },
  { value: "class6", label: "Class 6" },
  { value: "class7", label: "Class 7" },
  { value: "class8", label: "Class 8" },
];

const subjectOptionsMap = {
  "11th": [
    { value: "english", label: "English" },
    { value: "physics", label: "Physics" },
    { value: "chemistry", label: "Chemistry" },
  ],
  class6: [
    { value: "math", label: "Mathematics" },
    { value: "english", label: "English" },
  ],
  class7: [
    { value: "science", label: "Science" },
    { value: "sst", label: "Social Studies" },
  ],
  class8: [
    { value: "hindi", label: "Hindi" },
    { value: "computer", label: "Computer" },
  ],
};

const mediumOptions = [
  { value: "english", label: "English" },
  { value: "hindi", label: "Hindi" },
];

// Dummy question bank data with more examples
const dummyQuestionBank = [
  {
    id: 1,
    class: "11th",
    subject: "english",
    medium: "english",
    question:
      "Select the correct passive voice conversion: They will complete the project next month.",
    options: [
      "A. The project will be completed next month.",
      "B. The project was completed next month.",
      "C. The project is completed next month.",
      "D. The project will complete next month.",
    ],
    correctAnswer: "A. The project will be completed next month.",
  },
  {
    id: 2,
    class: "11th",
    subject: "english",
    medium: "english",
    question:
      "Identify the reported speech for: 'I am going to the library,' she said.",
    options: [
      "A. She said that she was going to the library.",
      "B. She said that she is going to the library.",
      "C. She said that she will go to the library.",
      "D. She said she had gone to the library.",
    ],
    correctAnswer: "A. She said that she was going to the library.",
  },
  {
    id: 3,
    class: "class6",
    subject: "math",
    medium: "english",
    question: "What is the sum of 10 and 15?",
    options: ["A. 20", "B. 25", "C. 30", "D. 5"],
    correctAnswer: "B. 25",
  },
  {
    id: 4,
    class: "class7",
    subject: "science",
    medium: "english",
    question: "What is the chemical symbol for water?",
    options: ["A. CO2", "B. H2O", "C. O2", "D. NaCl"],
    correctAnswer: "B. H2O",
  },
];

const QuestionList = () => {
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedMedium, setSelectedMedium] = useState(null);
  const [isFilterSelected, setIsFilterSelected] = useState(false); // New state to track filter interaction
  const [subjectOptions, setSubjectOptions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // Effect to update subject options when class changes
  useEffect(() => {
    if (selectedClass) {
      setSubjectOptions(subjectOptionsMap[selectedClass.value] || []);
      setSelectedSubject(null);
    } else {
      setSubjectOptions([]);
      setSelectedSubject(null);
    }
  }, [selectedClass]);

  // Effect to reset the `isFilterSelected` flag if all filters are cleared
  useEffect(() => {
    if (!selectedClass && !selectedSubject && !selectedMedium) {
      setIsFilterSelected(false);
    }
  }, [selectedClass, selectedSubject, selectedMedium]);

  // Effect to filter questions based on selections
  useEffect(() => {
    let tempQuestions = [...dummyQuestionBank];

    // Filter by class if selected
    if (selectedClass) {
      tempQuestions = tempQuestions.filter(
        (q) => q.class === selectedClass.value
      );
    }

    // Filter by subject if selected
    if (selectedSubject) {
      tempQuestions = tempQuestions.filter(
        (q) => q.subject === selectedSubject.value
      );
    }

    // Filter by medium if selected
    if (selectedMedium) {
      tempQuestions = tempQuestions.filter(
        (q) => q.medium === selectedMedium.value
      );
    }

    setFilteredQuestions(tempQuestions);
    setCurrentQuestionIndex(0); // Reset to the first question whenever filters change
  }, [selectedClass, selectedSubject, selectedMedium]);

  const handleNext = () => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const currentQuestion = filteredQuestions[currentQuestionIndex];
  const showQuestions = isFilterSelected && filteredQuestions.length > 0;

  return (
    <Mainlayout>
      <div className="px-6 py-4">
        <div className="bg-gray-100 h-8 w-full flex items-center justify-between font-bold text-lg px-4">
          Question Bank Review
          <span className="font-medium text-sm">
            <Link to={RoutesPath.login}>Dashboard</Link> &gt;{" "}
            <Link
              to={RoutesPath.questionList}
              className="text-blue-800 hover:text-blue-700"
            >
              Question bank reviewer
            </Link>
          </span>
        </div>

        <div className="bg-white rounded-md shadow-sm p-6 mt-4">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Question Paper
          </h3>

          {/* Dropdowns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Select
              options={classOptions}
              value={selectedClass}
              onChange={(value) => {
                setSelectedClass(value);
                setIsFilterSelected(true);
              }}
              placeholder="Class"
            />
            <Select
              options={subjectOptions}
              value={selectedSubject}
              onChange={(value) => {
                setSelectedSubject(value);
                setIsFilterSelected(true);
              }}
              placeholder="Subject"
              isDisabled={!selectedClass}
            />
            <Select
              options={mediumOptions}
              value={selectedMedium}
              onChange={(value) => {
                setSelectedMedium(value);
                setIsFilterSelected(true);
              }}
              placeholder="Medium"
            />
          </div>

          {/* Conditional rendering based on whether a filter has been selected */}
          {showQuestions ? (
            <>
              <div className="mb-8 p-6">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">
                  Question {currentQuestionIndex + 1}
                </h4>
                <p className="text-base font-medium text-gray-900 mb-4">
                  <span className="font-semibold">
                    Select the correct passive voice conversion:
                  </span>{" "}
                  {currentQuestion.question.split(":")[1] ||
                    currentQuestion.question}
                </p>

                <ul className="space-y-3">
                  {currentQuestion.options.map((option, optIndex) => (
                    <li
                      key={optIndex}
                      className={`flex items-start gap-2 px-4 py-2 rounded-md`}
                      //   ${
                      //   option === currentQuestion.correctAnswer
                      //     ? "bg-green-50 border-green-500"
                      //     : "bg-white border-gray-300"
                      // }
                    >
                      <input
                        type="checkbox"
                        className="mt-1"
                        checked={option === currentQuestion.correctAnswer}
                        readOnly
                      />
                      <div className="flex flex-col text-sm font-medium text-gray-800 w-full">
                        <span
                          className={`${
                            option === currentQuestion.correctAnswer
                              ? "text-green-700 font-semibold"
                              : ""
                          }`}
                        >
                          {option}
                          {/* </span> */}
                          {option === currentQuestion.correctAnswer && (
                            <span className="text-green-600 text-md mt-1 px-6">
                              Correct Answer
                            </span>
                          )}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="flex justify-end mt-4 space-x-2">
                  <button
                    className="p-2 rounded border border-gray-300 text-gray-600 bg-blue-100 hover:bg-blue-200"
                    title="Edit"
                    onClick={() => console.log("Edit clicked")}
                  >
                    <MdOutlineEdit className="text-lg" />
                  </button>
                  <button
                    className="p-2 rounded border border-gray-300 text-green-600 bg-green-100 hover:bg-green-200"
                    title="Approve"
                    onClick={() => console.log("Approve clicked")}
                  >
                    <AiOutlineCheck className="text-lg" />
                  </button>
                </div>
              </div>
              <div className="flex justify-between mt-8">
                <button
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-md disabled:bg-opacity-50"
                  onClick={handlePrev}
                  disabled={currentQuestionIndex === 0}
                >
                  Previous
                </button>
                <button
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-md disabled:bg-opacity-50"
                  onClick={handleNext}
                  disabled={
                    currentQuestionIndex === filteredQuestions.length - 1
                  }
                >
                  Next
                </button>
              </div>
            </>
          ) : (
            // No Data component - visible on initial load or if filters yield no results
            <div className="flex flex-col items-center justify-center min-h-[40vh] opacity-90">
              <img
                src={noDataImg}
                alt="No data"
                className="w-48 md:w-56 mb-4"
              />
            </div>
          )}
        </div>
      </div>
    </Mainlayout>
  );
};

export default QuestionList;