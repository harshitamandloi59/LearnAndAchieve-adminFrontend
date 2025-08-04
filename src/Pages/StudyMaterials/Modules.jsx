


// import React from "react";
// import Mainlayout from "../../components/Layouts/Mainlayout";
// import { useLocation, useNavigate } from "react-router-dom";
// import { FaArrowRight } from "react-icons/fa";

// const Modules = () => {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const subjectData = location.state?.subject || {
//     subject: "Science 1",
//     color: "#A7D7C5",
//   };

//   const dummyChapters = [
//     {
//       _id: "1",
//       title: "Gravitation",
//       color: "#C8E6C9",
//       link: "https://example.com/video1",
//     },
//     {
//       _id: "2",
//       title: "Laws of Motion",
//       color: "#FFE0B2",
//       link: "https://example.com/video2",
//     },
//     {
//       _id: "3",
//       title: "Work & Energy",
//       color: "#B3E5FC",
//       link: "https://example.com/video3",
//     },
//     {
//       _id: "4",
//       title: "Sound",
//       color: "#F8BBD0",
//       link: "https://example.com/video4",
//     },
//     {
//       _id: "5",
//       title: "Light",
//       color: "#D1C4E9",
//       link: "https://example.com/video5",
//     },
//   ];

//   const handleChapterClick = (chapter) => {
//     navigate("/topics", {
//       state: {
//         chapterTitle: chapter.title,
//         chapterLink: chapter.link,
//         subject: subjectData.subject,
//       },
//     });
//   };

//   return (
//     <Mainlayout>
//       <div className="p-6">
//         <h3 className="text-lg font-bold text-black mb-6">Modules</h3>

//         <div className="text-xl font-bold text-blue-950 mb-4">
//           {subjectData.subject}
//         </div>

//         <div className="space-y-4 ">
//           {dummyChapters.map((chapter, index) => (
//             <div
//               key={chapter._id}
//               className="rounded-lg p-4 flex items-center border  hover:border-black justify-between shadow-md cursor-pointer"
//               style={{
//                 backgroundColor: chapter.color,
//               }}
//             >
//               <div>
//                 <p className="text-sm font-semibold text-gray-700 mb-1">
//                   Chapter {index + 1}:
//                 </p>
//                 <p className="text-base font-bold text-gray-900">
//                   {chapter.title}
//                 </p>
//               </div>
//               <div onClick={() => handleChapterClick(chapter)}>
//                 <FaArrowRight className="text-gray-800" />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </Mainlayout>
//   );
// };

// export default Modules;




import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import Mainlayout from "../../components/Layouts/Mainlayout";
import ApiService from "../../Services/ApiService";

const Modules = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const subjectData = location.state?.subject || {
    subject: "Science",
    color: "#A7D7C5",
  };

  const [chapters, setChapters] = useState([]);

  const chapterColors = [
    "#C8E6C9", // light green
    "#FFE0B2", // light orange
    "#B3E5FC", // light blue
    "#F8BBD0", // pink
    "#D1C4E9", // lavender
  ];

  useEffect(() => {
    if (subjectData._id) {
      fetchChapters(subjectData._id);
    }
  }, [subjectData]);

  const fetchChapters = async (subjectId) => {
    try {
      const res = await ApiService.getChaptersBySubjectId(subjectId);
      setChapters(res?.data?.data || []);
    } catch (error) {
      console.error("Error fetching chapters:", error);
    }
  };

  const handleChapterClick = (chapter) => {
    navigate("/topics", {
      state: {
        name: chapter.name,
        _id: chapter._id,
        
      },
    });
  };

  return (
    <Mainlayout>
      <div className="p-6">
        <h3 className="text-lg font-bold text-black mb-6">Modules</h3>

        <div className="text-xl font-bold text-blue-950 mb-4">
          {subjectData.subject}
        </div>

        {chapters.length === 0 ? (
          <p className="text-gray-600">No chapters found.</p>
        ) : (
          <div className="space-y-4">
            {chapters.map((chapter, index) => (
              <div
                key={chapter._id}
                className="rounded-lg p-4 flex items-center border hover:border-black justify-between shadow-md cursor-pointer"
                style={{
                  backgroundColor: chapterColors[index % chapterColors.length],
                }}
              >
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-1">
                    Chapter {index + 1}:
                  </p>
                  <p className="text-base font-bold text-gray-900">
                    {chapter.name}
                  </p>
                </div>
                <div onClick={() => handleChapterClick(chapter)}>
                  <FaArrowRight className="text-gray-800" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Mainlayout>
  );
};

export default Modules;
