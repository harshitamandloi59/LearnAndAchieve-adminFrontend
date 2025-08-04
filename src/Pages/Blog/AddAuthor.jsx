

// import React, { useState } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import Mainlayout from "../../components/Layouts/Mainlayout";
// import RoutesPath from "../../Utils/RoutesPath";
// import ApiService from "../../Services/ApiService";
// import SessionManager from "../../components/Utils/Session";
// import ValidationRegex from "../../Utils/Validation";
// import { toast } from "react-toastify";
// import * as Yup from "yup";

// export default function AddAuthor() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const editData = location.state?.author || null;
//   const isEditMode = !!editData;

//   const [name, setName] = useState(editData?.name || "");
//   const [briefIntro, setBriefIntro] = useState(editData?.briefIntro || "");
//   const [image, setImage] = useState(null); // New image file
//   const [facebook, setFacebook] = useState(editData?.facebook || "");
//   const [instagram, setInstagram] = useState(editData?.instagram || "");
//   const [linkedin, setLinkedin] = useState(editData?.linkedin || "");
//   const [youtube, setYoutube] = useState(editData?.youtube || "");
//   const [twitter, setTwitter] = useState(editData?.twitter || "");
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState({});

//   const validationSchema = Yup.object({
//     authorName: ValidationRegex.authorName,
//     brifIntro: ValidationRegex.brifIntro,
//   });
//   const handleFileChange = (e) => {
//     setImage(e.target.files[0]);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const values = {
//       authorName: name,
//       brifIntro: brifIntro,
//     };
//     const formData = new FormData();
//     formData.append("name", name);
//     formData.append("briefIntro", briefIntro);
//     if (image) formData.append("image", image);
//     formData.append("facebook", facebook);
//     formData.append("instagram", instagram);
//     formData.append("linkedin", linkedin);
//     formData.append("youtube", youtube);
//     formData.append("twitter", twitter);

//     if (isEditMode) {
//       formData.append("id", editData._id);
//     }
//     setSubmitting(true);
//     try {
//       await validationSchema.validate(values, { abortEarly: false });
//       setError({});

//       await ApiService.AddAndUpdateAuthor(formData);
//       8;
//       toast.success(
//         isEditMode
//           ? "Author updated successfully!"
//           : "Author added successfully!"
//       );
//       navigate(RoutesPath.viewAuthor);
//     } catch (err) {
//       // console.log(err);
//       // alert("Error saving author");
//       if (err.name === "ValidationError") {
//         const newErrors = {};
//         err.inner.forEach((error) => {
//           newErrors[error.path] = error.message;
//         });
//         setError(newErrors);
//       } else {
//         console.error("Error:", err);
//         setError({ general: "Something went wrong. Please try again." });
//         toast.error("Something went wrong. Please try again.");
//       }
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <Mainlayout>
//       <div className="bg-gray-100 h-16 w-full ml-6 pr-12 flex items-center justify-between pt-2 font-bold text-lg">
//         AUTHORS
//         <span className="font-medium text-sm">
//           <Link to={RoutesPath.login}>Dashboard</Link> &gt;{" "}
//           <Link
//             to={RoutesPath.AddAuthor}
//             className="text-blue-800 hover:text-blue-700"
//           >
//             {isEditMode ? "Edit Author" : "Add Author"}
//           </Link>
//         </span>
//       </div>

//       <form
//         onSubmit={handleSubmit}
//         className="p-6 mx-6 bg-white rounded shadow-md max-w-full"
//       >
//         <h2 className="text-2xl font-semibold mb-6">
//           {isEditMode ? "Edit Author" : "Add Author"}
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block mb-1 font-medium text-gray-700">
//               Name<span className="text-red-600">*</span>
//             </label>
//             <input
//               className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
//               placeholder="Author Name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//             />
//             {error.authorName && (
//               <p className="mt-1 text-sm text-red-500">{error.authorName}</p>
//             )}
//           </div>
//           <div>
//             <label className="block mb-1 font-medium text-gray-700">
//               Upload Image
//             </label>
//             <input
//               type="file"
//               accept="image/jpeg, image/jpg, image/webp"
//               className="w-full border border-dashed px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
//               onChange={handleFileChange}
//             />
//             <p className="text-red-600 text-sm mt-1">
//               (Extension: jpg, jpeg, webp) Note: Dimension Size 1000x600 px
//             </p>

//             {/* ✅ Image preview + file name display */}
//             {isEditMode && editData.image && !image && (
//               <p className="text-green-600 text-sm mt-1">
//                 Selected file: author/{editData.image}
//               </p>
//             )}
//           </div>

//           <div className="md:col-span-2">
//             <label className="block mb-1 font-medium text-gray-700">
//               Brief Intro<span className="text-red-600">*</span>
//             </label>
//             <textarea
//               className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
//               rows={3}
//               value={briefIntro}
//               onChange={(e) => setBriefIntro(e.target.value)}
//               placeholder="Brief Intro"
//             />
//             {error.brifIntro && (
//               <p className="mt-1 text-sm text-red-500">{error.brifIntro}</p>
//             )}
//           </div>

//           {/* Social Media Links */}
//           <div>
//             <label className="block mb-1 font-medium text-gray-700">
//               Facebook Link
//             </label>
//             <input
//               className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
//               value={facebook}
//               onChange={(e) => setFacebook(e.target.value)}
//               placeholder="Facebook"
//             />
//           </div>
//           <div>
//             <label className="block mb-1 font-medium text-gray-700">
//               Instagram Link
//             </label>
//             <input
//               className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
//               value={instagram}
//               onChange={(e) => setInstagram(e.target.value)}
//               placeholder="Instagram"
//             />
//           </div>
//           <div>
//             <label className="block mb-1 font-medium text-gray-700">
//               LinkedIn Link
//             </label>
//             <input
//               className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
//               value={linkedin}
//               onChange={(e) => setLinkedin(e.target.value)}
//               placeholder="LinkedIn"
//             />
//           </div>
//           <div>
//             <label className="block mb-1 font-medium text-gray-700">
//               YouTube Link
//             </label>
//             <input
//               className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
//               value={youtube}
//               onChange={(e) => setYoutube(e.target.value)}
//               placeholder="YouTube"
//             />
//           </div>
//           <div>
//             <label className="block mb-1 font-medium text-gray-700">
//               Twitter Link
//             </label>
//             <input
//               className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
//               value={twitter}
//               onChange={(e) => setTwitter(e.target.value)}
//               placeholder="Twitter"
//             />
//           </div>
//         </div>

//         <div className="mt-8 flex justify-end gap-4">
//           <button
//             type="submit"
//             disabled={submitting}
//             className={`bg-blue-900 text-white font-semibold flex items-center rounded-md overflow-hidden ${
//               submitting ? "opacity-60" : ""
//             }`}
//           >
//             <span className="px-6 py-2 hover:bg-blue-950 flex items-center gap-2">
//               {submitting && (
//                 <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//               )}
//               {submitting ? "Saving..." : isEditMode ? "Update" : "Submit"}
//             </span>
//             <span className="bg-blue-700 hover:bg-blue-800 w-10 h-full flex items-center justify-center">
//               ✓
//             </span>
//           </button>
//         </div>
//       </form>
//     </Mainlayout>
//   );
// }
// -------------------------------------------------------------------




import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Mainlayout from "../../components/Layouts/Mainlayout";
import RoutesPath from "../../Utils/RoutesPath";
import ApiService from "../../Services/ApiService";
import SessionManager from "../../components/Utils/Session";
import ValidationRegex from "../../Utils/Validation";
import { toast } from "react-toastify";
import * as Yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
export default function AddAuthor() {
  const navigate = useNavigate();
  const location = useLocation();
  const editData = location.state?.author || null;
  const isEditMode = !!editData;

  const [name, setName] = useState(editData?.name || "");
  const [briefIntro, setBriefIntro] = useState(editData?.briefIntro || "");
  const [image, setImage] = useState(null); // New image file
  const [facebook, setFacebook] = useState(editData?.facebook || "");
  const [instagram, setInstagram] = useState(editData?.instagram || "");
  const [linkedin, setLinkedin] = useState(editData?.linkedin || "");
  const [youtube, setYoutube] = useState(editData?.youtube || "");
  const [twitter, setTwitter] = useState(editData?.twitter || "");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState({});

  const validationSchema = Yup.object({
    name: ValidationRegex.requiredField,
    briefIntro: ValidationRegex.requiredField,
  });
  const {
    handleSubmit: onFormSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });
  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // const values = {
    //   authorName: name,
    //   brifIntro: brifIntro,
    // };
    const formData = new FormData();
    formData.append("name", name);
    formData.append("briefIntro", briefIntro);
    if (image) formData.append("image", image);
    formData.append("facebook", facebook);
    formData.append("instagram", instagram);
    formData.append("linkedin", linkedin);
    formData.append("youtube", youtube);
    formData.append("twitter", twitter);

    if (isEditMode) {
      formData.append("id", editData._id);
    }
    setSubmitting(true);
    try {
      await validationSchema.validate(values, { abortEarly: false });
      setError({});

      await ApiService.AddAndUpdateAuthor(formData);
      
      toast.success(
        isEditMode
          ? "Author updated successfully!"
          : "Author added successfully!"
      );
      navigate(RoutesPath.viewAuthor);
    } catch (err) {
      // console.log(err);
      // alert("Error saving author");
      if (err.name === "ValidationError") {
        const newErrors = {};
        err.inner.forEach((error) => {
          newErrors[error.path] = error.message;
        });
        setError(newErrors);
      } else {
        console.error("Error:", err);
        setError({ general: "Something went wrong. Please try again." });
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Mainlayout>
      <div className="bg-gray-100 h-16 w-full ml-6 pr-12 flex items-center justify-between pt-2 font-bold text-lg">
        AUTHORS
        <span className="font-medium text-sm">
          <Link to={RoutesPath.login}>Dashboard</Link> &gt;{" "}
          <Link
            to={RoutesPath.AddAuthor}
            className="text-blue-800 hover:text-blue-700"
          >
            {isEditMode ? "Edit Author" : "Add Author"}
          </Link>
        </span>
      </div>

      <form
        onSubmit={onFormSubmit(handleSubmit)}
        className="p-6 mx-6 bg-white rounded shadow-md max-w-full"
      >
        <h2 className="text-2xl font-semibold mb-6">
          {isEditMode ? "Edit Author" : "Add Author"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Name<span className="text-red-600">*</span>
            </label>
            <input
              className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
              placeholder="Author Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Upload Image
            </label>
            <input
              type="file"
              accept="image/jpeg, image/jpg, image/webp"
              className="w-full border border-dashed px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
              onChange={handleFileChange}
            />
            <p className="text-red-600 text-sm mt-1">
              (Extension: jpg, jpeg, webp) Note: Dimension Size 1000x600 px
            </p>

            {/* ✅ Image preview + file name display */}
            {isEditMode && editData.image && !image && (
              <p className="text-green-600 text-sm mt-1">
                Selected file: author/{editData.image}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block mb-1 font-medium text-gray-700">
              Brief Intro<span className="text-red-600">*</span>
            </label>
            <textarea
              className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
              rows={3}
              value={briefIntro}
              onChange={(e) => setBriefIntro(e.target.value)}
              placeholder="Brief Intro"
            />
            {errors. briefIntro && (
              <p className="text-red-500 text-sm">{errors. briefIntro.message}</p>
            )}
          </div>

          {/* Social Media Links */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Facebook Link
            </label>
            <input
              className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
              value={facebook}
              onChange={(e) => setFacebook(e.target.value)}
              placeholder="Facebook"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Instagram Link
            </label>
            <input
              className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
              placeholder="Instagram"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              LinkedIn Link
            </label>
            <input
              className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              placeholder="LinkedIn"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              YouTube Link
            </label>
            <input
              className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
              value={youtube}
              onChange={(e) => setYoutube(e.target.value)}
              placeholder="YouTube"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Twitter Link
            </label>
            <input
              className="w-full border px-3 py-2 rounded-lg border-gray-300 focus:border-blue-500 focus:outline-none"
              value={twitter}
              onChange={(e) => setTwitter(e.target.value)}
              placeholder="Twitter"
            />
          </div>
        </div>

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
    </Mainlayout>
  );
}
