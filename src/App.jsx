import React from "react";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { AuthContextProvider } from "./Context/authContext";
import AllRoutes from "./Routes/AllRoutes";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  return (
    <AuthContextProvider>
      <BrowserRouter>
        <AllRoutes />
        <ToastContainer theme="colored" />
      </BrowserRouter>
    </AuthContextProvider>
  );
}

export default App;
