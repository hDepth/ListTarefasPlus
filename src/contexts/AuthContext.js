// // src/contexts/AuthContext.js
// import React, { createContext, useState, useEffect } from "react";
// import { auth } from "../services/firebase";

// export const AuthContext = createContext();

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Auto-login (listener do Firebase)
//   useEffect(() => {
//     const unsubscribe = auth().onAuthStateChanged((usr) => {
//       setUser(usr);
//       setLoading(false);
//     });
//     return unsubscribe;
//   }, []);

//   const signInEmail = (email, password) =>
//     auth().signInWithEmailAndPassword(email, password);

//   const signUpEmail = (email, password) =>
//     auth().createUserWithEmailAndPassword(email, password);

//   const signOut = () => auth().signOut();

//   return (
//     <AuthContext.Provider
//       value={{ user, loading, signInEmail, signUpEmail, signOut }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }
