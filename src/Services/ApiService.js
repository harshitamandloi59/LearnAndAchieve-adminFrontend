import React from "react";
import axios from "axios";
import ApiConstants from "../Utils/ApiConstant";
import SessionManager from "../components/Utils/Session";
const ApiService = {
  AdminLogin: async (email, password) => {
    try {
      const response = await axios.post(
        ApiConstants.login,
        { email: email, password: password },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status === 200) {
        return response;
      } else {
        throw new Error(response.data);
      }
    } catch (error) {
      console.error("Login error:", error?.response || error);
      throw error;
    }
  },
  LoginOtp: async (otp, oldToken) => {
    try {
      const response = await axios.post(
        ApiConstants.verifyLoginOtp,
        { otp },
        {
          headers: {
            Authorization: `Bearer ${oldToken}`,
          },
        }
      );

      if (response.status === 200) {
        return response;
      } else {
        throw new Error(response.data);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.error || "Something went wrong");
    }
  },
  Forgot: async (email) => {
    try {
      const response = await axios.post(ApiConstants.forgotPassword, {
        email: email,
      });
      if (response.status === 200) {
        return response;
      } else {
        throw new Error(response.data);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.error || "Something went wrong");
    }
  },
  // AddMockTest: async (data, token) => {
  //   try {
  //     const headers = {
  //       Authorization: `Bearer ${token}`,
  //     };

  //     if (data._id) {
  //       console.log(data._id,"data");

  //       // await axios.put(`${ApiConstants.mockTestBase}${data._id}`, data, { headers });
  //       await axios.put(`${ApiConstants.createMockTest}${data._id}`, data, {
  //         headers,
  //       });

  //     } else {
  //       await axios.post(ApiConstants.createMockTest, data, { headers });
  //     }

  //     return true;
  //   } catch (err) {
  //     console.error("Error saving mock test:", err);
  //     throw err;
  //   }
  // },

  // AddMockTest: async (data) => {
  //   console.log("asdf", data);
  //   try {
  //     const response = await axios.post(
  //       ApiConstants.AddMockTest,
  //       {
  //         id: data.id || "",
  //         mockTestName: data.mockTestName,
  //         medium: data.medium,
  //         class: data.class,
  //         duration: data.duration,
  //         subjects: data.subjects,
  //         totalQuestions: data.totalQuestions,
  //       },
  //       {
  //         headers: {
  //           Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
  //         },
  //       }
  //     );

  //     if (response.status === 200) {
  //       return response;
  //     } else {
  //       throw new Error();
  //     }
  //   } catch {
  //     throw new Error();
  //   }
  // },

  AddMockTest: async (data, token) => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      // ✅ Console for debug
      console.log("🚀 Final Payload going to backend:", data);
      console.log("✅ typeof totalQuestions:", typeof data.totalQuestions);
      console.log("✅ typeof duration:", typeof data.duration);

      let response;

      if (data._id) {
        response = await axios.put(
          `${ApiConstants.AddMockTest}/${data._id}`,
          data,
          { headers }
        );
      } else {
        response = await axios.post(ApiConstants.AddMockTest, data, {
          headers,
        });
      }

      return response.data;
    } catch (err) {
      console.error(
        "❌ Error in AddMockTest:",
        err.response?.data || err.message
      );
      throw err.response?.data || err;
    }
  },

  getAllMockTest: async (query, limit, offset) => {
    try {
      const response = await axios.get(
        ApiConstants.getAllMockTest +
          `?query=${query}&limit=${limit}&offset=${offset}`,
        {
          headers: {
            Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
          },
        }
      );

      return response;
    } catch (error) {
      console.error("Fetching mock tests error:", error?.response || error);
      throw error;
    }
  },
  getAllClasses: async () => {
    try {
      const response = await axios.get(ApiConstants.getAllClasses, {
        headers: {
          Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
        },
      });

      return response;
    } catch (error) {
      console.error("Fetching mock tests error:", error?.response || error);
      throw error;
    }
  },
  selectByClass: async (classId) => {
    try {
      const response = await axios.get(
        `${ApiConstants.selectByClass}/${classId}`,
        {
          headers: {
            Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
          },
        }
      );
      return response;
    } catch (error) {
      console.error("Fetching subjects error:", error?.response || error);
      throw error;
    }
  },
  statusChange: async (id, newStatus) => {
    try {
      const res = await axios.put(
        `${ApiConstants.statusChange}/${id}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
          },
        }
      );
      console.log("Status updated:", res.data);
      return res.data;
    } catch (error) {
      console.error("Error updating status:", error);
      throw error;
    }
  },
  deleteMockTest: async (data) => {
    try {
      await axios.delete(ApiConstants.deleteMockTest, {
        data,
        headers: {
          Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
        },
      });
    } catch (err) {
      console.error("Delete error:", err);
    }
  },
  getAllSubjectList: async (query, limit, newOffset) => {
    try {
      const response = await axios.get(
        ApiConstants.getAllSubjectList +
          `?query=${query}&limit=${limit}&offset=${newOffset}`,
        {
          headers: {
            Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
          },
        }
      );

      return response;
    } catch (error) {
      console.error("Fetching mock tests error:", error?.response || error);
      throw error;
    }
  },
  subjectStatusChange: async (id, newStatus) => {
    try {
      const res = await axios.put(
        `${ApiConstants.subjectStatusChange}/${id}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
          },
        }
      );
      console.log("Status updated:", res.data);
      return res.data;
    } catch (error) {
      console.error("Error updating status:", error);
      throw error;
    }
  },
  deleteSubjects: async (data) => {
    try {
      await axios.delete(ApiConstants.deleteSubjects, {
        data, // directly send { id: "..." } or { ids: [...] }
        headers: {
          Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
        },
      });
    } catch (err) {
      console.error("Delete error:", err);
    }
  },
  filterByClass: async (classId) => {
    try {
      const response = await axios.get(
        `${ApiConstants.filterByClass}/${classId}`,
        {
          headers: {
            Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
          },
        }
      );
      return response;
    } catch (error) {
      console.error("Fetching subjects error:", error?.response || error);
      throw error;
    }
  },
  addOrUpdateSubject: async (formData, token) => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      };

      const response = await axios.post(ApiConstants.addSubject, formData, {
        headers,
      });

      return response.data;
    } catch (err) {
      console.error(" Error in addOrUpdateSubject:", err.response?.data || err);
      throw err.response?.data || err;
    }
  },

  AddAndUpdateAuthor: async (formData) => {
    try {
      const headers = {
        Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
        "Content-Type": "multipart/form-data",
      };

      const response = await axios.post(ApiConstants.addAuthor, formData, {
        headers,
      });

      return response.data;
    } catch (err) {
      console.error(
        "❌ Error in AddAndUpdateAuthor:",
        err.response?.data || err
      );
      throw err.response?.data || err;
    }
  },

  getAllAuthors: async (name, limit, offset) => {
    try {
      const response = await axios.get(
        ApiConstants.getAllAuthors +
          `?name=${name}&limit=${limit}&offset=${offset}`,
        {
          headers: {
            Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
          },
        }
      );
      return response;
    } catch (error) {
      console.error("Fetching authors error:", error?.response || error);
      throw error;
    }
  },
  authorStatusChange: async (id, isActive) => {
    try {
      const res = await axios.patch(
        `${ApiConstants.AuthorStatusChange}/${id}`,
        { isActive }, // ✅ Correct field name
        {
          headers: {
            Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
          },
        }
      );
      return res.data;
    } catch (error) {
      console.error("Error updating status:", error);
      throw error;
    }
  },
  authorDelete: async (data) => {
    try {
      await axios.delete(ApiConstants.AuthorDelete, {
        data, // directly send { id: "..." } or { ids: [...] }
        headers: {
          Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
        },
      });
    } catch (err) {
      console.error("Delete error:", err);
    }
  },
  // coordinator---------------
  AddAndUpdateCoordinator: async (payload) => {
    try {
      const headers = {
        Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
        "Content-Type": "application/json",
      };

      const response = await axios.post(ApiConstants.addCoordinator, payload, {
        headers,
      });

      return response.data;
    } catch (err) {
      console.error(
        "❌ Error in AddAndUpdateCoordinator:",
        err.response?.data || err
      );
      throw err.response?.data || err;
    }
  },
  getCoordinator: async (search, limit, offset) => {
    try {
      const response = await axios.get(
        ApiConstants.getCoordinator +
          `?search=${search}&limit=${limit}&offset=${offset}`,
        {
          headers: {
            Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
          },
        }
      );
      return response;
    } catch (error) {
      console.error("Fetching authors error:", error?.response || error);
      throw error;
    }
  },
  CoordinatorStatus: async (id, newStatus) => {
    try {
      const res = await axios.patch(
        `${ApiConstants.coordinatorStatus}/${id}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
          },
        }
      );
      console.log("Status updated:", res.data);
      return res.data;
    } catch (error) {
      console.error("Error updating status:", error);
      throw error;
    }
  },
  coordinatorDelete: async (data) => {
    try {
      await axios.delete(ApiConstants.deleteCoordinator, {
        data,
        headers: {
          Authorization: `Bearer ${SessionManager.shared.getSessionToken()}`,
        },
      });
    } catch (err) {
      console.error("Delete error:", err);
    }
  },
  // ----------------Study-Material------------------

  getChaptersBySubjectId: async (subjectId) => {
    try {
      const response = await axios.get(
        `${ApiConstants.getChaptersBySubjectId}/${subjectId}`
      );
      return response;
    } catch (error) {
      console.error("Fetching study modules error:", error?.response || error);
      throw error;
    }
  },
  getTopicsByModuleId: async (moduleId) => {
    try {
      const response = await axios.get(
        `${ApiConstants.getTopicsByModuleId}/${moduleId}`
      );
      return response;
    } catch (error) {
      console.error("Fetching study modules error:", error?.response || error);
      throw error;
    }
  },
};

export default ApiService;
