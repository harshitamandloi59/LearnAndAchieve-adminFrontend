// import React, { useContext, useEffect } from "react";
// import { Route, Routes, Navigate, useNavigate } from "react-router-dom";
// import Signup from "../components/signup";
// import Login from "../components/login";
// import Basic from "../components/Basic";
// import Forgot from "../components/Forgot";
// import Otp from "../components/Otp";
// import Reset from "../components/Reset";
// import About from "../components/About";
// import Contact from "../components/Contact";
// import Deals from "../components/Deals";
// import { AuthContext } from "../components/Context/authContext";
// import SessionManager from "../components/Utils/Session";

// function AllRoutes() {
//   const { isAuthenticated, user } = useContext(AuthContext);
//   console.log("isAuthenticated", SessionManager.shared.getSessionToken());
//   console.log("SessionManager", SessionManager.shared.getData());
//   const navigate = useNavigate();
//   useEffect(() => {
//     // console.log(isAuthenticated,user);

//     if (SessionManager.shared.getSessionToken()) {
//       navigate("/basic");
//     }
//   }, []);
//   return (
//     <Routes>
//       <Route path="/signup" element={<Signup />} />
//       <Route path="/" element={<Login />} />
//       <Route path="/forgot" element={<Forgot />} />
//       <Route path="/otp" element={<Otp />} />
//       <Route path="/reset" element={<Reset />} />
//       {isAuthenticated ? (
//         <>
//           <Route path="/basic" element={<Basic />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/deals" element={<Deals />} />
//           {/* Optional: Redirect root to /basic if authenticated */}
//           {/* <Route path="*" element={<Navigate to="/basic" />} /> */}
//         </>
//       ) : (
//         // If not authenticated, redirect all other routes to login
//         <Route path="*" element={<Navigate to="/" />} />
//       )}
//     </Routes>
//   );
// }

// export default AllRoutes;

import React, { useContext, useEffect } from "react";
import { Route, Routes, Navigate, useNavigate } from "react-router-dom";
import Signup from "../components/signup";
import Login from "../Pages/Auth/Login";
import Basic from "../components/Basic";
import Reset from "../components/Reset";
import About from "../components/About";
import Contact from "../components/Contact";
import Deals from "../components/Deals";
import { AuthContext } from "../Context/authContext";
import SessionManager from "../components/Utils/Session";
import ViewTest from "../Pages/MockTest/View";
import Forgot from "../Pages/Auth/Forgot";
import LoginOtp from "../Pages/Auth/LoginOtp";
import Otp from "../Pages/Auth/Otp";
import AddTest from "../Pages/MockTest/AddTest";
import RoutesPath from "../Utils/RoutesPath";
import SubjectMasterView from "../Pages/SubjectMaster/SubjectMasterView";
import AddAuthor from "../Pages/Blog/AddAuthor";
import ViewAuthor from "../Pages/Blog/viewAuthor";
import AddCoordinator from "../Pages/Cordinator/AddCoordinator";
import ViewCoordinator from "../Pages/Cordinator/viewCoordinator";
import StudyMaterials from "../Pages/StudyMaterials/StudyMaterial";
import Modules from "../Pages/StudyMaterials/Modules";
import Topics from "../Pages/StudyMaterials/Topics";
import QuestionList from "../Pages/Reviewers/QuestionList";
import History from "../Pages/Reviewers/History";
import UpdateQuestion from "../Pages/Reviewers/UpdateQuestion";
// import EditTest from "../components/View";

function AllRoutes() {
  const { isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  console.log(isAuthenticated, "isAuthenticateddddd");
  // useEffect(() => {
  //   if (SessionManager.shared.getSessionToken()) {
  //     navigate("/basic");
  //   }
  // }, []);

  return (
    <Routes>
      <Route path={RoutesPath.signup} element={<Signup />} />

      {/* Login route: redirect to dashboard if logged in */}
      <Route
        path={RoutesPath.login}
        element={isAuthenticated ? <Navigate to="/basic" /> : <Login />}
      />

      <Route path={RoutesPath.forgot} element={<Forgot />} />
      <Route path={RoutesPath.otp} element={<Otp />} />
      <Route path={RoutesPath.reset} element={<Reset />} />
      <Route path={RoutesPath.loginOtp} element={<LoginOtp />} />

      {/* Protected Routes */}
      {isAuthenticated ? (
        <>
          <Route path={RoutesPath.basic} element={<Basic />} />
          <Route path={RoutesPath.about} element={<About />} />
          <Route path={RoutesPath.contact} element={<Contact />} />
          <Route path={RoutesPath.deals} element={<Deals />} />
          <Route path={RoutesPath.addTest} element={<AddTest />} />
          <Route path={RoutesPath.editTest} element={<AddTest />} />
          <Route path={RoutesPath.viewTest} element={<ViewTest />} />
          <Route
            path={RoutesPath.subjectViewMaster}
            element={<SubjectMasterView />}
          />
          <Route path={RoutesPath.addAuthor} element={<AddAuthor />} />
          <Route path={RoutesPath.editAuthor} element={<AddAuthor />} />

          <Route path={RoutesPath.viewAuthor} element={<ViewAuthor />} />
          <Route
            path={RoutesPath.addCoordinator}
            element={<AddCoordinator />}
          />
          <Route
            path={RoutesPath.editCoordinator}
            element={<AddCoordinator />}
          />
          <Route
            path={RoutesPath.viewCoordinator}
            element={<ViewCoordinator />}
          />
          <Route path={RoutesPath.studyMaterial} element={<StudyMaterials />} />
          <Route path={RoutesPath.modules} element={<Modules />} />
          <Route path={RoutesPath.topics} element={<Topics />} />
          <Route path={RoutesPath.questionList} element={<QuestionList />} />
          <Route path={RoutesPath.updateQuestion} element={<UpdateQuestion />} />

          <Route path={RoutesPath.history} element={<History />} />

          {/* <Route path="*" element={<Navigate to="/basic" replace />} /> */}
        </>
      ) : // Not authenticated => redirect all other routes to login
      null}
    </Routes>
  );
}

export default AllRoutes;
