const BASE_URL = import.meta.env.VITE_API_URL;
const ADMIN_URL = BASE_URL + "api/admin/";
const MOCKTEST_URL = BASE_URL + "api/mockTest/";
const CLASS_MASTER_URL = BASE_URL + "api/classMaster/";
const SUBJECT_URL = BASE_URL + "api/subject/";
const AUTHOR_URL=BASE_URL+"api/author/";
const COORDINATOR_URL = BASE_URL + "api/coordinators/";
const STUDYMATERIAL_MODULE = BASE_URL + "api/module/";
const TOPICS_URL=BASE_URL+"api/topic/"
const ApiConstants = {
  BASE_URL: BASE_URL,

  // Auth Endpoints
  login: ADMIN_URL + "login",
  forgotPassword: ADMIN_URL + "send-reset-otp",
  verifyLoginOtp: ADMIN_URL + "verify-login-otp",

  // Mock Test Endpoints
  AddMockTest: MOCKTEST_URL + "add",
  getAllMockTest: MOCKTEST_URL + "list",
  statusChange: MOCKTEST_URL + "status",
  deleteMockTest: MOCKTEST_URL + "delete",
  getAllClasses: CLASS_MASTER_URL + "all",
  selectByClass: SUBJECT_URL + "class",
  filterByClass: SUBJECT_URL + "class",
  getAllSubjectList: SUBJECT_URL + "list",
  subjectStatusChange: SUBJECT_URL + "status",
  deleteSubjects: SUBJECT_URL + "delete",
  addSubject: SUBJECT_URL + "add",
  // --------Blog Author End points-----------------
  addAuthor: AUTHOR_URL + "add",
  getAllAuthors: AUTHOR_URL + "get",
  AuthorStatusChange: AUTHOR_URL + "toggle",
  AuthorDelete: AUTHOR_URL + "delete",
  // ----------Coordinator-------------
  addCoordinator: COORDINATOR_URL + "add",
  getCoordinator: COORDINATOR_URL + "get",
  coordinatorStatus: COORDINATOR_URL + "toggle",
  deleteCoordinator: COORDINATOR_URL + "delete",
  // --------------Study-Material-----------------
  getChaptersBySubjectId: STUDYMATERIAL_MODULE + "modules",
  getTopicsByModuleId:TOPICS_URL+"get"
};

export default ApiConstants;
