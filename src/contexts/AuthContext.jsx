import React, { useState, createContext, useContext, useEffect } from "react";


import {
   signOut,
   createUserWithEmailAndPassword,
   signInWithEmailAndPassword,
   onAuthStateChanged,
   sendPasswordResetEmail,
} from "firebase/auth";

import { auth } from "../firebase";

const AuthContext = createContext();

export function useAuth() {
   return useContext(AuthContext);
}

export function AuthProvider({ children }) {
   const [currentUser, setCurrentUser] = useState({});
   const [loading, setLoading] = useState(true);

   const signUp = (email, password) => {
      return createUserWithEmailAndPassword(auth, email, password);
   };

   const login = (email, password) => {
      return signInWithEmailAndPassword(auth, email, password);
   };

   const logout = () => {
      return signOut(auth);
   };

   const resetPassword = (email) => {
      return sendPasswordResetEmail(auth, email);
   }

   useEffect(() => {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
         setCurrentUser(user);
         setLoading(false)
      });
      return unsubscribe;
   }, [])

   const value = {
      login,
      signUp,
      logout,
      resetPassword,
      currentUser,
   };
   return (
      <AuthContext.Provider value={value}>
         {loading || children}
      </AuthContext.Provider>
   );
}
