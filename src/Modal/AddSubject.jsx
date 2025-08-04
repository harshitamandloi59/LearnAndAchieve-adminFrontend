


import React, { useState, useEffect } from "react";
import SessionManager from "../components/Utils/Session";
import ApiService from "../Services/ApiService";
import Button from "../components/Reusable/Button";

function AddSubjectModal({ onClose, editData = null }) {
  const [classList, setClassList] = useState([]);
  const [selectedClass, setSelectedClass] = useState(editData?.classId || "");
  const [subject, setSubject] = useState(editData?.subject || "");
  const [image, setImage] = useState(null);
  const [color, setColor] = useState(editData?.color || "#000000");
  const [loading, setLoading] = useState(false);

  const token = SessionManager.shared.getSessionToken();

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await ApiService.getAllClasses();
        setClassList(res.data.data || []);
      } catch (err) {
        console.error("Error loading classes:", err);
      }
    };
    fetchClasses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedClass || !subject || (!image && !editData?.image) || !color) {
      alert("Please fill in all required fields.");
      return;
    }

    const formData = new FormData();
    formData.append("classId", selectedClass);
    formData.append("subject", subject);
    formData.append("color", color);
    if (image) formData.append("image", image);
    if (editData?._id) formData.append("id", editData._id);

    try {
      setLoading(true);
      await ApiService.addOrUpdateSubject(formData, token);
      alert(`Subject ${editData ? "updated" : "added"} successfully!`);
      onClose(true);
    } catch (err) {
      console.error("Add/Update error:", err);
      alert(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 relative">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">
            {editData ? "Edit Subject" : "Add Subject"}
          </h2>
          <button
            onClick={() => onClose(false)}
            className="text-2xl text-gray-500 hover:text-black"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {/* class dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Class<span className="text-red-500">*</span>
            </label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
              required
            >
              <option value="">Select Class</option>
              {classList.map((cls) => (
                <option key={cls._id} value={cls._id}>
                  {cls.class}
                </option>
              ))}
            </select>
          </div>

          {/* subject name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Subject<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
              placeholder="Enter subject"
              required
            />
          </div>

          {/* image upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Subject Image<span className="text-red-500">*</span>
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="mt-1 block w-full border border-gray-300 rounded px-3 py-2"
              required={!editData?.image}
            />
          </div>

          {/* color picker */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Color<span className="text-red-500">*</span>
            </label>
            <div className="border border-dotted border-gray-300 rounded px-2 py-2">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-10 h-8 border-none cursor-pointer bg-transparent"
                required
              />
            </div>
          </div>

          {/* submit button */}
          <div className="flex justify-end mt-4">
            <Button type="submit" disabled={loading}>
              {loading
                ? editData
                  ? "Updating..."
                  : "Adding..."
                : editData
                ? "Update"
                : "Add"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddSubjectModal;
