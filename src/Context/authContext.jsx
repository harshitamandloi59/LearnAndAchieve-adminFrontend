// import { useEffect, createContext, useState } from "react";
// import SessionManager from "../Utils/Session";

// export const AuthContext = createContext();

// export const AuthContextProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   useEffect(() => {
//     const initAuth = async () => {
//       const token = SessionManager.shared.getSessionToken();
//       console.log('token',token)
//       if (token) {
//         alert(1)
//         setIsAuthenticated(true);
//         // Token mil gaya, ab user data fetch karo
//         // const userData = await SessionManager.shared.getData(); // <-- yahan change kiya hai, pehle result ko ignore karte the
//         // if (userData) {
//         //   setUser(userData); // <-- user data ko set kar rahe hain
//         //   setIsAuthenticated(true);
//         // } else {
//         //   // agar user data na mile to session clear karo
//         //   SessionManager.shared.clearSession();
//         //   setUser(null);
//         //   setIsAuthenticated(false);
//         // }
//       } else {
//         setUser(null);
//         setIsAuthenticated(false);
//       }
//     };
//     initAuth();
//   }, []);

//   return (
//     <AuthContext.Provider
//       value={{ isAuthenticated, user, setUser, setIsAuthenticated }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };



import { useEffect, createContext, useState } from "react";
import SessionManager from "../components/Utils/Session";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      const token = SessionManager.shared.getSessionToken();
      console.log("token", token);
      if (token) {
        
        setIsAuthenticated(true);
        // Token mil gaya, ab user data fetch karo
        // const userData = await SessionManager.shared.getData(); // <-- yahan change kiya hai, pehle result ko ignore karte the
        // if (userData) {
        //   setUser(userData); // <-- user data ko set kar rahe hain
        //   setIsAuthenticated(true);
        // } else {
        //   // agar user data na mile to session clear karo
        //   SessionManager.shared.clearSession();
        //   setUser(null);
        //   setIsAuthenticated(false);
        // }
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
    };
    initAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, user, setUser, setIsAuthenticated }}
    >
      {children}
    </AuthContext.Provider>
  );
};

