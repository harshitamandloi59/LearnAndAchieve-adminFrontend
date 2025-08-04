// import React from "react";
// import cart from "../../assets/images/shopping_cart-removebg-preview.png";
// import { Link, useNavigate } from "react-router-dom";
// import SessionManager from "../Utils/Session";

// function Mainlayout({ children }) {
//   const logOut = () => {
//     SessionManager.shared.clearSession();
//     window.location.href = "/";
//   };
//   return (
//     <>
//       {/* Top Navbar */}
//       <div className="h-14 w-full bg-red-900 text-md font-normal">
//         <ul className="flex text-white py-3 px-10 items-center">
//           <li className="px-5 hover:text-red-600">
//             <Link to="/about">About Us</Link>
//           </li>
//           <li className="px-5 hover:text-red-600">
//             <Link to="/contact">Customer Support</Link>{" "}
//           </li>
//           <li className="px-96">Get 20% off your first order.</li>
//           <li className="flex justify-center pl-20">
//             <img
//               className="h-10 w-10 rounded-full py-1 px-1 object-cover"
//               src="https://w7.pngwing.com/pngs/384/706/png-transparent-computer-icons-user-login-gender-miscellaneous-desktop-wallpaper-account-thumbnail.png"
//               alt="login"
//             />
//           </li>
//           <button onClick={logOut} className="pl-2 py-1 text-red-600">
//             Log out
//           </button>
//         </ul>
//       </div>

//       {/* Middle Section: Logo, Search, Cart */}
//       <div className="h-24 w-full bg-red-600 flex items-center px-10">
//         <h1 className="text-white font-semibold text-[35px]">𝐂𝐥𝐨𝐯𝐞𝐫𝐬.</h1>
//         <div className="flex-grow flex justify-center">
//           <input
//             type="text"
//             className="h-10 w-96 border-2 border-white placeholder-white text-md rounded-l-full px-4 text-white bg-transparent"
//             placeholder="Search a product e.g. milk"
//           />
//           <button className="h-10 w-10 bg-white rounded-r-full">
//             <img
//               className="object-cover px-3 py-2"
//               src="https://img.icons8.com/ios7/600/search.png"
//               alt="search bar"
//             />
//           </button>
//         </div>
//         <div className="relative ml-6">
//           <img className="h-10 w-10 object-cover" src={cart} alt="cart" />
//           <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-white text-red-600 flex items-center justify-center text-xs font-bold">
//             0
//           </div>
//         </div>
//       </div>

//       {/* Navigation Menu */}
//       <div className="h-16 w-full bg-white relative z-20">
//         <ul className="h-full text-black flex justify-center gap-20 text-lg font-normal items-center">
//           <li className="hover:text-red-600">
//             <Link to="/deals">Deals</Link>
//           </li>

//           {/* Food with Dropdown (fixed) */}
//           <li className="relative group">
//             <span className="cursor-pointer">Food</span>

//             <ul className="absolute left-0 top-full mt-0 w-52 bg-white shadow-lg border rounded-md opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-200 z-20">
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Vegetables
//               </li>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Fruit
//               </li>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Meat & Poultry
//               </li>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Fish & Seafood
//               </li>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Bakery
//               </li>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Dairy & Eggs
//               </li>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Pastas & Grains
//               </li>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Cereals & Snacks
//               </li>
//             </ul>
//           </li>

//           {/* <li>Beverages</li> */}
//           <li className="relative group">
//             <span className="cursor-pointer">Beverages</span>

//             <ul className="absolute left-0 top-full mt-0 w-52 bg-white shadow-lg border rounded-md opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-200 z-20">
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Tea
//               </li>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Coffee
//               </li>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Soft Driks
//               </li>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Beer
//               </li>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Wine
//               </li>
//             </ul>
//           </li>
//           {/* <li>Household</li> */}
//           <li className="relative group">
//             <span className="cursor-pointer">Household</span>

//             <ul className="absolute left-0 top-full mt-0 w-52 bg-white shadow-lg border rounded-md opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-200 z-20">
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Home & Kitchen
//               </li>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Cleaning Supplies
//               </li>
//             </ul>
//           </li>
//           {/* <li>Personal Care</li> */}
//           <li className="relative group">
//             <span className="cursor-pointer">Household</span>

//             <ul className="absolute left-0 top-full mt-0 w-52 bg-white shadow-lg border rounded-md opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-200 z-20">
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Personal Hygiene
//               </li>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Babies
//               </li>
//             </ul>
//           </li>
//           <li className="text-red-600">My Orders</li>
//         </ul>
//       </div>

//       {/* Page Content */}
//       <main className="min-h-[calc(100vh-10rem)] bg-gray-50">{children}</main>

//       {/* Footer */}
//       <footer className="bg-red-600 text-white py-16 px-6 h-[500px]">
//         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10 text-sm">
//           <div className="space-y-6">
//             <h2 className="text-3xl font-bold">Clovers.</h2>
//             <div>
//               <span className="inline-block text-white px-2 py-2 font-semibold mb-2">
//                 Need Help?
//               </span>
//               <p>
//                 Visit our{" "}
//                 <a href="#" className="underline">
//                   Customer Support
//                 </a>
//                 <br />
//                 for assistance or call us at
//               </p>
//               <p className="mt-2 font-bold text-lg">123-456-7890</p>
//             </div>
//             <div className="flex space-x-4 pt-4 text-xl">
//               <a href="#">
//                 <i className="fab fa-facebook-f"></i>
//               </a>
//               <a href="#">
//                 <i className="fab fa-instagram"></i>
//               </a>
//               <a href="#">
//                 <i className="fab fa-twitter"></i>
//               </a>
//               <a href="#">
//                 <i className="fab fa-youtube"></i>
//               </a>
//             </div>
//           </div>

//           {/* Menu */}
//           <div>
//             <h3 className="font-bold text-lg mb-4">Menu</h3>
//             <ul className="space-y-6">
//               <li>
//                 <a href="#">Deals</a>
//               </li>
//               <li>
//                 <a href="#">Food</a>
//               </li>
//               <li>
//                 <a href="#">Beverages</a>
//               </li>
//               <li>
//                 <a href="#">Household</a>
//               </li>
//               <li>
//                 <a href="#">Personal Care</a>
//               </li>
//               <li>
//                 <a href="#">My Orders</a>
//               </li>
//             </ul>
//           </div>

//           {/* Categories */}
//           <div>
//             <h3 className="font-bold text-lg mb-4">Categories</h3>
//             <ul className="space-y-6">
//               <li>
//                 <a href="#">Vegetables</a>
//               </li>
//               <li>
//                 <a href="#">Bakery</a>
//               </li>
//               <li>
//                 <a href="#">Wine</a>
//               </li>
//               <li>
//                 <a href="#">Dairy & Eggs</a>
//               </li>
//               <li>
//                 <a href="#">Meat & Poultry</a>
//               </li>
//               <li>
//                 <a href="#">Soft Drinks</a>
//               </li>
//               <li>
//                 <a href="#">Cleaning Supplies</a>
//               </li>
//               <li>
//                 <a href="#">Cereal & Snacks</a>
//               </li>
//             </ul>
//           </div>

//           {/* Info */}
//           <div>
//             <h3 className="font-bold text-lg mb-4">Info</h3>
//             <ul className="space-y-6">
//               <li>
//                 <a href="#">FAQ</a>
//               </li>
//               <li>
//                 <a href="#">About Us</a>
//               </li>
//               <li>
//                 <a href="#">Customer Support</a>
//               </li>
//               <li>
//                 <a href="#">Locations</a>
//               </li>
//             </ul>
//           </div>

//           {/* My Choice */}
//           <div>
//             <h3 className="font-bold text-lg mb-4">My Choice</h3>
//             <ul className="space-y-6">
//               <li>
//                 <a href="#">Favorites</a>
//               </li>
//               <li>
//                 <a href="#">My Orders</a>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </footer>
//     </>
//   );
// }

// export default Mainlayout;
// ===================================================================================================

import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Context/authContext";
import SessionManager from "../Utils/Session";
import logo from "../../assets/images/learner_logo-removebg-preview.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import RoutesPath from "../../Utils/RoutesPath";
import questionIcon from "../../assets/images/questionIcon.svg";
import CoordinatorIcon from "../../assets/images/Coordinatorrupees.svg";

import subjectIcon from "../../assets/images/questionIcon.svg"; // or your custom icon

export default function Mainlayout({ children }) {
  const { user, setUser, setIsAuthenticated } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const [mockOpen, setMockOpen] = useState(false);
  const [blogOpen, setBlogOpen] = useState(false);
  const [coordinateOpen, setCoordinateOpen] = useState(false);
const [reviwerOpen,setReviwerOpen]=useState(false)
  const location = useLocation();
  const navigate = useNavigate();

  // Open Mock Test dropdown by default on these routes
  useEffect(() => {
    if (
      location.pathname === RoutesPath.viewTest ||
      location.pathname === RoutesPath.addTest
    ) {
      setMockOpen(true);
    } else if (
      location.pathname === RoutesPath.viewAuthor ||
      location.pathname === RoutesPath.addAuthor
    ) {
      setBlogOpen(true);
    } else if (
      location.pathname === RoutesPath.viewCoordinator ||
      location.pathname === RoutesPath.addCoordinator
    ) {
      setCoordinateOpen(true);
    } else if (
      location.pathname === RoutesPath.history ||                  //Reviews
      location.pathname === RoutesPath.questionList
    ) {
      setReviwerOpen(true);
    }
  }, [location.pathname]);

  const handleLogout = () => {
    SessionManager.shared.clearSession();
    setUser(null);
    setIsAuthenticated(false);
    window.location.href = "/";
  };

  return (
    <>
      {/* Sidebar */}
      <div
        className={`bg-gray-800 text-white w-64 h-screen fixed top-0 left-0 z-30 transform transition-transform duration-300 overflow-y-auto scrollbar-hide ${
          open ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:block`}
      >
        {/* Close button for mobile */}
        <div className="md:hidden text-right p-4">
          <button onClick={() => setOpen(false)} className="text-xl">
            ✖
          </button>
        </div>

        {/* Logo */}
        <div className="py-10 px-6">
          <img className="w-36 mx-auto" src={logo} alt="logo" />
        </div>

        {/* Sidebar Links */}
        <nav className="flex flex-col space-y-6 text-lg font-medium items-center">
          <Link
            to="/"
            className="w-full text-center py-3 hover:bg-gray-700 transition-all"
          >
            Home
          </Link>

          <Link
            to="/"
            className="w-full text-center py-3 hover:bg-gray-700 transition-all"
          >
            About
          </Link>

          {/* Mock Test Dropdown */}
          <div className="w-full pl-8">
            <button
              onClick={() => {
                const mockRoutes = [RoutesPath.viewTest, RoutesPath.addTest];
                if (mockRoutes.includes(location.pathname)) {
                  setMockOpen(!mockOpen);
                } else {
                  navigate(RoutesPath.viewTest);
                }
              }}
              className={`w-full py-3 px-3 hover:bg-gray-700 rounded-l-xl transition-all flex items-center justify-between ${
                mockOpen ? "bg-gray-700" : ""
              }`}
            >
              <div className="flex items-center space-x-4">
                <img src={questionIcon} alt="icon" className="w-4 h-4" />
                <span className="text-white font-semibold">Mock Test</span>
              </div>
              <span className="text-white text-sm">{mockOpen ? "▾" : "▸"}</span>
            </button>

            {mockOpen && (
              <div className="ml-6 border-l-[1.5px] border-gray-500 mt-1">
                {/* Add */}
                <div className="relative pl-12 pt-2 h-9">
                  <div className="absolute left-0 top-1/2 w-10 h-px bg-gray-500 -translate-y-1/2" />
                  <Link
                    to={RoutesPath.addTest}
                    onClick={() => setMockOpen(true)}
                    className={`block text-sm ${
                      location.pathname === RoutesPath.addTest
                        ? "text-orange-500"
                        : "text-gray-300"
                    }`}
                  >
                    Add
                  </Link>
                </div>

                {/* View */}
                <div className="relative pl-12 pt-2 h-9">
                  <div className="absolute left-0 top-1/2 w-10 h-px bg-gray-500 -translate-y-1/2" />
                  <Link
                    to={RoutesPath.viewTest}
                    onClick={() => setMockOpen(true)}
                    className={`block text-sm ${
                      location.pathname === RoutesPath.viewTest
                        ? "text-orange-500"
                        : "text-gray-300"
                    }`}
                  >
                    View
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            to={RoutesPath.subjectViewMaster}
            className={`w-full py-3 px-10 flex items-center gap-4 transition-all ${
              location.pathname === RoutesPath.subjectViewMaster
                ? "text-gray-200 bg-gray-700"
                : "text-white hover:bg-gray-700"
            }`}
          >
            <img src={subjectIcon} alt="subject icon" className="w-4 h-4" />
            <span className="font-medium">Subject Master</span>
          </Link>

          {/*Blog */}
          <div className="w-full pl-8">
            <button
              onClick={() => {
                const blogRoutes = [
                  RoutesPath.viewAuthor,
                  RoutesPath.addAuthor,
                ];
                if (blogRoutes.includes(location.pathname)) {
                  setBlogOpen(!blogOpen);
                } else {
                  navigate(RoutesPath.viewAuthor);
                }
              }}
              className={`w-full py-3 px-3 hover:bg-gray-700 rounded-l-xl transition-all flex items-center justify-between ${
                blogOpen ? "bg-gray-700" : ""
              }`}
            >
              <div className="flex items-center space-x-4">
                <img src={questionIcon} alt="icon" className="w-4 h-4" />
                <span className="text-white font-semibold">Blog</span>
              </div>
              <span className="text-white text-sm">{blogOpen ? "▾" : "▸"}</span>
            </button>

            {blogOpen && (
              <div className="ml-6 border-l-[1.5px] border-gray-500 mt-1">
                {/* Add */}
                <div className="relative pl-12 pt-2 h-9">
                  <div className="absolute left-0 top-1/2 w-10 h-px bg-gray-500 -translate-y-1/2" />
                  <Link
                    to={RoutesPath.addAuthor}
                    onClick={() => setBlogOpen(true)}
                    className={`block text-sm ${
                      location.pathname === RoutesPath.addAuthor
                        ? "text-orange-500"
                        : "text-gray-300"
                    }`}
                  >
                    Add Author
                  </Link>
                </div>

                {/* View */}
                <div className="relative pl-12 pt-2 h-9">
                  <div className="absolute left-0 top-1/2 w-10 h-px bg-gray-500 -translate-y-1/2" />
                  <Link
                    to={RoutesPath.viewAuthor}
                    onClick={() => setBlogOpen(true)}
                    className={`block text-sm ${
                      location.pathname === RoutesPath.viewAuthor
                        ? "text-orange-500"
                        : "text-gray-300"
                    }`}
                  >
                    View Author
                  </Link>
                </div>
              </div>
            )}
          </div>
          {/* ------Coordinator-------- */}
          <div className="w-full pl-8">
            <button
              onClick={() => {
                const coordinatorRoutes = [
                  RoutesPath.viewCoordinator,
                  RoutesPath.addCoordinator,
                ];
                if (coordinatorRoutes.includes(location.pathname)) {
                  setBlogOpen(!coordinateOpen);
                } else {
                  navigate(RoutesPath.viewCoordinator);
                }
              }}
              className={`w-full py-3 px-3 hover:bg-gray-700 rounded-l-xl transition-all flex items-center justify-between ${
                coordinateOpen ? "bg-gray-700" : ""
              }`}
            >
              <div className="flex items-center space-x-4">
                <img src={CoordinatorIcon} alt="icon" className="w-4 h-4" />
                <span className="text-white font-semibold">Coordinator</span>
              </div>
              <span className="text-white text-sm">
                {coordinateOpen ? "▾" : "▸"}
              </span>
            </button>

            {coordinateOpen && (
              <div className="ml-6 border-l-[1.5px] border-gray-500 mt-1">
                {/* Add */}
                <div className="relative pl-12 pt-2 h-9">
                  <div className="absolute left-0 top-1/2 w-10 h-px bg-gray-500 -translate-y-1/2" />
                  <Link
                    to={RoutesPath.addCoordinator}
                    onClick={() => setCoordinateOpen(true)}
                    className={`block text-sm ${
                      location.pathname === RoutesPath.addCoordinator
                        ? "text-orange-500"
                        : "text-gray-300"
                    }`}
                  >
                    Add
                  </Link>
                </div>

                {/* View */}
                <div className="relative pl-12 pt-2 h-9">
                  <div className="absolute left-0 top-1/2 w-10 h-px bg-gray-500 -translate-y-1/2" />
                  <Link
                    to={RoutesPath.viewCoordinator}
                    onClick={() => setBlogOpen(true)}
                    className={`block text-sm ${
                      location.pathname === RoutesPath.viewCoordinator
                        ? "text-orange-500"
                        : "text-gray-300"
                    }`}
                  >
                    View
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/studyMaterial"
            className="w-full text-center py-3 hover:bg-gray-700 transition-all"
          >
            StudyMaterial
          </Link>
          <div className="w-full pl-8">
            <button
              onClick={() => {
                const reviewerRoutes = [RoutesPath.history, RoutesPath.questionList];
                if (reviewerRoutes.includes(location.pathname)) {
                  setReviwerOpen(!reviwerOpen);
                } else {
                  navigate(RoutesPath.history);
                }
              }}
              className={`w-full py-3 px-3 hover:bg-gray-700 rounded-l-xl transition-all flex items-center justify-between ${
                reviwerOpen ? "bg-gray-700" : ""
              }`}
            >
              <div className="flex items-center space-x-4">
                <img src={questionIcon} alt="icon" className="w-4 h-4" />
                <span className="text-white font-semibold">Reviwer</span>
              </div>
              <span className="text-white text-sm">
                {reviwerOpen ? "▾" : "▸"}
              </span>
            </button>

            {reviwerOpen && (
              <div className="ml-6 border-l-[1.5px] border-gray-500 mt-1">
                {/* Add */}
                <div className="relative pl-12 pt-2 h-9">
                  <div className="absolute left-0 top-1/2 w-10 h-px bg-gray-500 -translate-y-1/2" />
                  <Link
                    to={RoutesPath.questionList}
                    onClick={() => setReviwerOpen(true)}
                    className={`block text-sm ${
                      location.pathname === RoutesPath.questionList
                        ? "text-orange-500"
                        : "text-gray-300"
                    }`}
                  >
                    Questions List
                  </Link>
                </div>

                {/* View */}
                <div className="relative pl-12 pt-2 h-9">
                  <div className="absolute left-0 top-1/2 w-10 h-px bg-gray-500 -translate-y-1/2" />
                  <Link
                    to={RoutesPath.history}
                    onClick={() => setReviwerOpen(true)}
                    className={`block text-sm ${
                      location.pathname === RoutesPath.history
                        ? "text-orange-500"
                        : "text-gray-300"
                    }`}
                  >
                    History
                  </Link>
                </div>
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* Top Navbar */}
      <div className="fixed top-0 left-0 md:left-64 right-0 h-16 bg-white  text-black flex items-center justify-between px-4 md:px-6 z-20">
        {/* Left: Toggle + Welcome */}
        <div className="flex items-center space-x-4">
          <button className="md:hidden text-2xl" onClick={() => setOpen(true)}>
            ☰
          </button>
          <span className="font-semibold text-xl">
            Welcome{user?.username ? `, ${user.username}!` : "!"}
          </span>
        </div>

        {/* Right: Avatar + Logout */}
        <div className="flex items-center space-x-2">
          <img
            className="h-8 w-8 rounded-full object-cover"
            src="https://w7.pngwing.com/pngs/384/706/png-transparent-computer-icons-user-login-gender-miscellaneous-desktop-wallpaper-account-thumbnail.png"
            alt="avatar"
          />
          <button
            onClick={handleLogout}
            className="text-red-600 rounded px-3 py-[2px] hover:text-red-800"
          >
            Log out
          </button>
        </div>
      </div>

      {/* Page Content */}
      <div className="pt-14 md:pl-64 overflow-x-hidden">
        <div className="h-[calc(100vh-3.5rem)]  bg-gray-100">{children}</div>
      </div>
    </>
  );
}
