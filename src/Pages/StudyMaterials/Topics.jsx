// import React, { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";
// import Mainlayout from "../../components/Layouts/Mainlayout";
// import ApiService from "../../Services/ApiService";
// import pdfImage from "../../assets/images/pdfImage.png";

// const getVideoId = (url) => {
//   const regExp = /^.*(?:youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=)([^#&?]*).*/;
//   const match = url.match(regExp);
//   return match && match[1].length === 11 ? match[1] : null;
// };

// const Topics = () => {
//   const location = useLocation();
//   const moduleId = location.state?._id;
//   const moduleName = location.state?.name || "Module";
//   const [topics, setTopics] = useState([]);

//   useEffect(() => {
//     if (moduleId) fetchTopics(moduleId);
//   }, [moduleId]);

//   const fetchTopics = async (id) => {
//     try {
//       const res = await ApiService.getTopicsByModuleId(id);
//       setTopics(res?.data?.data || []);
//     } catch (err) {
//       console.error("Error fetching topics:", err);
//     }
//   };

//   return (
//     <Mainlayout>
//       <div className="p-4">
//         <h1 className="text-2xl font-bold text-gray-800 mb-6">
//           {topics[0]?.topicName || "Topic Name"}
//         </h1>

//         {topics.length === 0 ? (
//           <p className="text-gray-600">No topics found.</p>
//         ) : (
//           <div className="flex flex-col gap-6">
//             {topics.map((topic, index) => (
//               <div key={index} className="border-b pb-6">
//                 {/* Topic Name */}

//                 {/* YouTube Links */}
//                 {Array.isArray(topic.youtubeLink) &&
//                   topic.youtubeLink.length > 0 && (
//                     <>
//                       <h3 className="text-md font-medium text-blue-800 mb-2">
//                         Videos:
//                       </h3>
//                       <div className="flex flex-wrap gap-4 mb-4">
//                         {topic.youtubeLink.map((link, idx) => {
//                           const videoId = getVideoId(link);
//                           return (
//                             videoId && (
//                               <iframe
//                                 key={idx}
//                                 width="320"
//                                 height="180"
//                                 className="rounded-lg shadow-md"
//                                 src={`https://www.youtube.com/embed/${videoId}`}
//                                 title={`${topic.topicName} Video ${idx + 1}`}
//                                 frameBorder="0"
//                                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                                 allowFullScreen
//                               />
//                             )
//                           );
//                         })}
//                       </div>
//                     </>
//                   )}

//                 {/* PDF Links */}
//                 {Array.isArray(topic.fileUrl) && topic.fileUrl.length > 0 && (
//                   <>
//                     <h3 className="text-md font-medium text-blue-800 mb-2">
//                       PDF Files:
//                     </h3>
//                     <div className="flex flex-wrap gap-4">
//                       {topic.fileUrl.map((fileUrl, fIdx) => {
//                         const fullFilename = fileUrl.split("/").pop();
//                         const actualFilename = fullFilename
//                           .split("-")
//                           .slice(1)
//                           .join("-");

//                         return (
//                           <a
//                             key={fIdx}
//                             href={`http://localhost:5000${fileUrl}`}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="w-32 border rounded-lg p-3 shadow hover:shadow-lg transition duration-300 flex flex-col items-center text-center bg-white"
//                           >
//                             <img
//                               src={pdfImage}
//                               alt="PDF"
//                               className="w-16 h-16 mb-2"
//                             />
//                             <span className="text-sm text-blue-600 hover:underline">
//                               {actualFilename}
//                             </span>
//                           </a>
//                         );
//                       })}
//                     </div>
//                   </>
//                 )}

//                 {/* Details */}
//                 {topic.details && (
//                   <>
//                     <h3 className="text-md font-medium text-blue-800 mt-4 mb-1">
//                       Details:
//                     </h3>
//                     <p className="text-sm text-gray-700">{topic.details}</p>
//                   </>
//                 )}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </Mainlayout>
//   );
// };

// export default Topics;

import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Mainlayout from "../../components/Layouts/Mainlayout";
import ApiService from "../../Services/ApiService";
import pdfImage from "../../assets/images/pdfImage.png";
import ReactPlayer from "react-player";

const getVideoId = (url) => {
  const regExp = /^.*(?:youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[1].length === 11 ? match[1] : null;
};

const Topics = () => {
  const location = useLocation();
  const moduleId = location.state?._id;
  const moduleName = location.state?.name || "Module";
  const [topics, setTopics] = useState([]);

  const [youtubeLink, setYoutubeLinks] = useState([]);
  const [playingVideo, setPlayingVideo] = useState({
    topicIndex: null,
    videoIndex: null,
  });

  useEffect(() => {
    if (moduleId) fetchTopics(moduleId);
  }, [moduleId]);

  const fetchTopics = async (id) => {
    try {
      const res = await ApiService.getTopicsByModuleId(id);
      console.log(res.data.data[0].youtubeLink, "res");
      setTopics(res?.data?.data || []);
      setYoutubeLinks(res.data.data[0].youtubeLink);
    } catch (err) {
      console.error("Error fetching topics:", err);
    }
  };

  return (
    <Mainlayout>
      <div className="p-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Topics</h1>
        <h2 className="text-2xl font-bold text-blue-800 mb-6 ">
          {topics[0]?.topicName || "Topic Name"}
        </h2>
        <div className="border-b border-gray-300 mt-4"></div>

        {topics.length === 0 ? (
          <p className="text-gray-600">No topics found.</p>
        ) : (
          <div className="flex flex-col gap-6">
            {topics.map((topic, topicIdx) => (
              <div key={topicIdx} className="border-b pb-6">
                {/* YouTube Links */}
                {youtubeLink.length > 0 && (
                  <>
                    <h3 className="text-md font-medium text-blue-800 mb-2">
                      Videos:
                    </h3>
                    <div className="flex flex-wrap gap-4 mb-4">
                      {youtubeLink.map((link, videoIdx) => {
                        const isPlaying =
                          playingVideo.topicIndex === topicIdx &&
                          playingVideo.videoIndex === videoIdx;
                        return (
                          <div key={videoIdx} className="rounded-lg shadow-md">
                            <ReactPlayer
                              src={link}
                              width="320px"
                              height="180px"
                              playing={isPlaying}
                              controls={true}
                              onPlay={() =>
                                setPlayingVideo({
                                  topicIndex: topicIdx,
                                  videoIndex: videoIdx,
                                })
                              }
                              onPause={() => {
                                if (
                                  playingVideo.topicIndex === topicIdx &&
                                  playingVideo.videoIndex === videoIdx
                                ) {
                                  setPlayingVideo({
                                    topicIndex: null,
                                    videoIndex: null,
                                  });
                                }
                              }}
                            />
                          </div>
                        );
                      })}
                    </div>
                    <div className="border-b border-gray-300 mt-4"></div>
                  </>
                )}

                {/* PDF Links */}
                {Array.isArray(topic.fileUrl) && topic.fileUrl.length > 0 && (
                  <>
                    <h3 className="text-md font-medium text-blue-800 mb-2">
                      PDF Files:
                    </h3>
                    <div className="flex flex-wrap gap-4">
                      {topic.fileUrl.map((fileUrl, fIdx) => {
                        const fullFilename = fileUrl.split("/").pop();
                        const actualFilename = fullFilename
                          .split("-")
                          .slice(1)
                          .join("-");

                        return (
                          <a
                            key={fIdx}
                            href={`http://localhost:5000${fileUrl}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-32 border rounded-lg p-3 shadow hover:shadow-lg transition duration-300 flex flex-col items-center text-center bg-white"
                          >
                            <img
                              src={pdfImage}
                              alt="PDF"
                              className="w-16 h-16 mb-2"
                            />
                            <span className="text-sm text-blue-600 hover:underline">
                              {actualFilename}
                            </span>
                          </a>
                        );
                      })}
                    </div>
                    <div className="border-b border-gray-300 mt-4"></div>
                  </>
                )}

                {/* Details */}
                {topic.details && (
                  <>
                    <h3 className="text-md font-medium text-blue-800 mt-4 mb-1">
                      Details:
                    </h3>
                    <p className="text-sm text-gray-700">{topic.details}</p>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </Mainlayout>
  );
};

export default Topics;
