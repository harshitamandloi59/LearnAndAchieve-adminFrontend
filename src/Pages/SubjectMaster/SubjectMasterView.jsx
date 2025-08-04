import React, { useState, useEffect } from "react";
import Mainlayout from "../../components/Layouts/Mainlayout";
import ConfirmationModal from "../../Modal/ConfirmationModel";
import { FaExclamation, FaTrash, FaSearch, FaPen } from "react-icons/fa";
import ApiService from "../../Services/ApiService";
import Button from "../../components/Reusable/Button";
import AddSubjectModal from "../../Modal/AddSubject";
import LoadingSpinner from "../../components/Reusable/Loading";

export default function SubjectMasterView() {
  const [subjects, setSubjects] = useState([]);
  const [showSubjectModal, setShowSubjectModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRows, setSelected] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [limit] = useState(5);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [classList, setClassList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedClass, setSelectedClass] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [modalData, setModalData] = useState({
    icon: null,
    text: "",
    color: "orange",
    onConfirm: () => {},
  });

  const fetchSubjects = async (term = "", page = 1) => {
    try {
      setLoading(true);
      const offset = (page - 1) * limit;
      const res = await ApiService.getAllSubjectList(term, limit, offset);
      setSubjects(res.data.subjects || []);
      setTotalPages(Math.ceil((res.data.total || 0) / limit));
      setTotalCount(res.data.total || 0);
      setCurrentPage(page);
    } catch (err) {
      console.error("Fetching subjects error:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchClasses = async () => {
    try {
      const res = await ApiService.getAllClasses();
      setClassList(res.data.data || []);
    } catch (err) {
      console.error("Error fetching class list:", err);
      setClassList([]);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      if (!selectedClass) fetchSubjects(searchTerm.trim(), 1);
    }, 300);
    return () => clearTimeout(id);
  }, [searchTerm]);

  useEffect(() => {
    if (!selectedClass) fetchSubjects(searchTerm.trim(), currentPage);
  }, [currentPage]);

  const showModal = (icon, text, color, onConfirm) => {
    setModalData({ icon, text, color, onConfirm });
    setShowConfirmModal(true);
  };

  const toggleCheckbox = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelected([]);
      setSelectAll(false);
    } else {
      setSelected(subjects.map((s) => s._id));
      setSelectAll(true);
    }
  };

  const handleDelete = async (id) => {
    setSubmitting(true);
    await ApiService.deleteSubjects(id);
    setSubjects((prev) => prev.filter((s) => s._id !== id));
    setSubmitting(false);
  };

  const handleBulkDelete = () => {
    showModal(
      <FaTrash />,
      "Are you sure you want to delete selected subjects?",
      "red",
      async () => {
        setSubmitting(true);
        await ApiService.deleteSubjects({ ids: selectedRows });
        setSubjects((prev) =>
          prev.filter((s) => !selectedRows.includes(s._id))
        );
        setSelected([]);
        setSelectAll(false);
        setSubmitting(false);
      }
    );
  };

  const handleStatusToggle = async (id, status) => {
    const newStatus = status === "active" ? "inactive" : "active";
    setSubmitting(true);
    await ApiService.subjectStatusChange(id, newStatus);
    setSubjects((prev) =>
      prev.map((s) => (s._id === id ? { ...s, status: newStatus } : s))
    );
    setSubmitting(false);
  };

  const handleClassFilterChange = async (e) => {
    const classId = e.target.value;
    setSelectedClass(classId);
    if (!classId) {
      fetchSubjects(searchTerm.trim(), 1);
      return;
    }
    try {
      setLoading(true);
      const res = await ApiService.filterByClass(classId);
      setSubjects(res.data || []);
      setTotalPages(1);
      setCurrentPage(1);
    } catch (err) {
      console.error("Error filtering by class:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Mainlayout>
      {loading ? (
        <LoadingSpinner text="Loading subjects..." />
      ) : (
        <div className="bg-gray-100 min-h-screen p-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-lg font-bold mb-3">SUBJECT MASTER</h1>

            <div className="bg-white p-5 rounded shadow space-y-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleBulkDelete}
                    disabled={selectedRows.length === 0 || submitting}
                    className={`w-9 h-9 text-white rounded flex items-center justify-center ${
                      selectedRows.length === 0 || submitting
                        ? "bg-red-200"
                        : "bg-red-600 hover:bg-red-700"
                    }`}
                    title="Delete selected"
                  >
                    <FaTrash />
                  </button>

                  <select
                    value={selectedClass}
                    onChange={handleClassFilterChange}
                    className="border font-semibold rounded-md px-4 py-2 focus:outline-none text-gray-500 w-64"
                  >
                    <option value="">Filter By Class</option>
                    {classList.map((cls) => (
                      <option key={cls._id} value={cls._id}>
                        {cls.class}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-5 flex-wrap">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search"
                      className="border placeholder:text-gray-500 font-semibold rounded-md px-4 py-2 pr-10 bg-gray-100 focus:outline-none text-gray-500"
                    />
                    <FaSearch className="absolute right-3 top-4 text-gray-400 text-sm" />
                  </div>

                  <Button
                    onClick={() => {
                      setEditData(null);
                      setShowSubjectModal(true);
                    }}
                    disabled={submitting}
                  >
                    Add Subject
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
                      <th className="px-4 py-2 text-left">Subject</th>
                      <th className="px-4 py-2 text-left">Class</th>
                      <th className="px-4 py-2 text-left">Status</th>
                      <th className="px-6 py-2 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-300">
                    {subjects.length ? (
                      subjects.map((subj, idx) => (
                        <tr key={subj._id}>
                          <td className="px-4 py-2 text-center w-28">
                            <input
                              type="checkbox"
                              checked={selectedRows.includes(subj._id)}
                              onChange={() => toggleCheckbox(subj._id)}
                            />
                          </td>
                          <td className="px-4 py-2">
                            {(currentPage - 1) * limit + idx + 1}
                          </td>
                          <td className="px-4 py-2">{subj.subject}</td>
                          <td className="px-4 py-2">{subj.class?.class}</td>
                          <td className="px-4 py-2">
                            <div
                              onClick={() =>
                                showModal(
                                  <FaExclamation />,
                                  "Change subject status?",
                                  "orange",
                                  () =>
                                    handleStatusToggle(subj._id, subj.status)
                                )
                              }
                              className={`relative w-8 h-4 rounded-full transition-colors duration-300 cursor-pointer ${
                                subj.status === "active"
                                  ? "bg-blue-600"
                                  : "bg-gray-300"
                              }`}
                            >
                              <div
                                className={`absolute top-[1.75px] h-3 w-3 bg-white rounded-full transition-all duration-300 ${
                                  subj.status === "active"
                                    ? "left-[18px]"
                                    : "left-[2px]"
                                }`}
                              />
                            </div>
                          </td>
                          <td className="px-4 py-3 w-36 space-x-2">
                            <button
                              onClick={() => {
                                setEditData({
                                  _id: subj._id,
                                  subject: subj.subject,
                                  color: subj.color,
                                  classId: subj.class?._id,
                                  image: subj.image,
                                });
                                setShowSubjectModal(true);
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
                                  "Delete this subject?",
                                  "red",
                                  () => handleDelete(subj._id)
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
                          colSpan="6"
                          className="px-4 py-4 text-center text-gray-500"
                        >
                          No subjects found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-between items-center mt-4 text-md text-gray-400">
                  <div className="px-2 ">
                    Showing {(currentPage - 1) * limit + 1} to{" "}
                    {Math.min(currentPage * limit, totalCount)} of {totalCount}{" "}
                    entries
                  </div>
                  <ul className="inline-flex items-center gap-2 text-sm select-none">
                    <li>
                      <button
                        onClick={() =>
                          setCurrentPage((p) => Math.max(p - 1, 1))
                        }
                        disabled={currentPage === 1}
                        className={`px-4 py-1.5 rounded font-semibold ${
                          currentPage === 1
                            ? "bg-white text-gray-400"
                            : "hover:bg-blue-50 cursor-pointer"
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
                          <li key={`dots-${page}`}>
                            <span className="px-2 text-gray-500">...</span>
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
                          setCurrentPage((p) => Math.min(p + 1, totalPages))
                        }
                        disabled={currentPage === totalPages}
                        className={`px-4 py-1.5 rounded font-semibold ${
                          currentPage === totalPages
                            ? "bg-white text-gray-400"
                            : "bg-white text-blue-700 hover:bg-blue-50 cursor-pointer"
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
      )}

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

      {showSubjectModal && (
        <AddSubjectModal
          editData={editData}
          onClose={(shouldRefresh = false) => {
            setShowSubjectModal(false);
            setEditData(null);
            if (shouldRefresh) fetchSubjects(searchTerm, currentPage);
          }}
        />
      )}
    </Mainlayout>
  );
}
