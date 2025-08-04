

// import React, { useEffect, useRef, useState } from "react";
// import Mainlayout from "../../components/Layouts/Mainlayout";
// import ApiService from "../../Services/ApiService";
// import { useNavigate } from "react-router-dom";

// const StudyMaterials = () => {
//   const [subjects, setSubjects] = useState([]);
//   const [page, setPage] = useState(0); // page number
//   const [hasMore, setHasMore] = useState(true);
//   const [isLoading, setIsLoading] = useState(false);

//   const loaderRef = useRef(null);
//   const navigate = useNavigate();
//   const limit = 10;

//   const fetchSubjects = async (pageNumber) => {
//     if (isLoading) return;

//     setIsLoading(true);
//     try {
//       const response = await ApiService.getAllSubjectList(
//         "",
//         limit,
//         pageNumber
//       );
//       const newSubjects = response.data.subjects || [];

//       setSubjects((prev) => [...prev, ...newSubjects]);
//       setHasMore(newSubjects.length === limit); // no more if returned less than limit
//     } catch (error) {
//       console.error("Error fetching subjects:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Initial fetch

//   // Observe loader div to trigger next page fetch
//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting && hasMore && !isLoading) {
//           setPage((prevPage) => prevPage + 1);
//           fetchSubjects(page);
//         }
//       },
//       {
//         root: null,
//         rootMargin: "20px",
//         threshold: 1.0,
//       }
//     );

//     const loader = loaderRef.current;
//     if (loader) observer.observe(loader);

//     return () => {
//       if (loader) observer.unobserve(loader);
//     };
//   }, [hasMore, isLoading, page]);

//   // Fetch more when page changes (except first which is handled above)
//   // useEffect(() => {
//   //   if (page > 0) {
//   //     fetchSubjects(page);
//   //   }
//   // }, [page]);

//   return (
//     <Mainlayout>
//       <div className="p-6">
//         <h2 className="text-2xl font-semibold mb-4">Subjects</h2>

//         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
//           {subjects.map((subject) => (
//             <div
//               key={subject._id}
//               onClick={() => navigate("/modules")}
//               className="rounded-2xl flex flex-col justify-between overflow-hidden cursor-pointer shadow-md hover:scale-105 transition duration-300"
//               style={{ height: "240px" }}
//             >
//               <div
//                 className="flex-grow flex items-center justify-center"
//                 style={{ backgroundColor: subject.color }}
//               >
//                 <img
//                   src={subject.image}
//                   alt={subject.subject}
//                   className="object-cover"
//                   style={{ aspectRatio: "1.95" }}
//                 />
//               </div>
//               <div
//                 className="text-white text-center py-3 text-xl font-medium"
//                 style={{ backgroundColor: subject.color, opacity: "80%" }}
//               >
//                 {subject.subject}
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* IntersectionObserver trigger */}
//         <div ref={loaderRef} className="h-10 mt-8 bg-transparent"></div>

//         {/* Loading state text */}
//         {hasMore && (
//           <div className="text-center mt-4 text-gray-500">Loading more...</div>
//         )}
//       </div>
//     </Mainlayout>
//   );
// };

// export default StudyMaterials;




import React, { useEffect, useRef, useState } from "react";
import Mainlayout from "../../components/Layouts/Mainlayout";
import ApiService from "../../Services/ApiService";
import { useNavigate } from "react-router-dom";

const StudyMaterials = () => {
  const [subjects, setSubjects] = useState([]);
  const [page, setPage] = useState(0); // page number
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const loaderRef = useRef(null);
  const navigate = useNavigate();
  const limit = 10;

  const fetchSubjects = async (pageNumber) => {
    if (isLoading) return;

    setIsLoading(true);
    try {
      const response = await ApiService.getAllSubjectList(
        "",
        limit,
        pageNumber
      );
      const newSubjects = response.data.subjects || [];

      setSubjects((prev) => [...prev, ...newSubjects]);
      setHasMore(newSubjects.length === limit); // no more if returned less than limit
    } catch (error) {
      console.error("Error fetching subjects:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Initial fetch

  // Observe loader div to trigger next page fetch
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasMore && !isLoading) {
          setPage((prevPage) => prevPage + 1);
          fetchSubjects(page);
        }
      },
      {
        root: null,
        rootMargin: "20px",
        threshold: 1.0,
      }
    );

    const loader = loaderRef.current;
    if (loader) observer.observe(loader);

    return () => {
      if (loader) observer.unobserve(loader);
    };
  }, [hasMore, isLoading, page]);

  // Fetch more when page changes (except first which is handled above)
  // useEffect(() => {
  //   if (page > 0) {
  //     fetchSubjects(page);
  //   }
  // }, [page]);

  return (
    <Mainlayout>
      <div className="p-6">
        <h2 className="text-2xl font-semibold mb-4">Subjects</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {subjects.map((subject) => (
            <div
              key={subject._id}
              onClick={() =>
                navigate("/modules", {
                  state: {
                    subject: {
                      _id: subject._id, // ✅ send ID
                      subject: subject.subject, // ✅ send name
                      
                    },
                  },
                })
              }
              className="rounded-2xl flex flex-col justify-between overflow-hidden cursor-pointer shadow-md hover:scale-105 transition duration-300"
              style={{ height: "240px" }}
            >
              <div
                className="flex-grow flex items-center justify-center"
                style={{ backgroundColor: subject.color }}
              >
                <img
                  src={subject.image}
                  alt={subject.subject}
                  className="object-cover h-auto w-full h-full px-6 py-6"
                  style={{ aspectRatio: "1.95" }}
                />
              </div>
              <div
                className="text-white text-center py-3 text-xl font-medium"
                style={{ backgroundColor: subject.color, opacity: "80%" }}
              >
                {subject.subject}
              </div>
            </div>
          ))}
        </div>

        {/* IntersectionObserver trigger */}
        <div ref={loaderRef} className="h-10 mt-8 bg-transparent"></div>

        {/* Loading state text */}
        {hasMore && (
          <div className="text-center mt-4 text-gray-500">Loading more...</div>
        )}
      </div>
    </Mainlayout>
  );
};

export default StudyMaterials;
