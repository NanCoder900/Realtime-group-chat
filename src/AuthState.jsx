import React, { useState, createContext, useContext, useRef } from "react";
// import { useAuthState } from "react-firebase-hooks/auth";

import {
   signOut,
   createUserWithEmailAndPassword,
   signInWithEmailAndPassword,
   onAuthStateChanged,
} from "firebase/auth";

import { auth } from "./firebase";

const AuthContext = createContext();

export function useAuthContext() {
   return useContext(AuthContext);
}

export function AuthProvider(props) {
   // const [signUpEmail, setSignUpEmail] = useState("");
   // const [signUpPassword, setSignUpPassword] = useState("");
   // const [loginEmail, setLoginEmail] = useState("");
   // const [loginPassword, setLoginPassword] = useState("");
   const SignUpEmailRef = useRef();
   const SignUpPasswordRef = useRef();
   const LoginEmailRef = useRef();
   const LoginPasswordRef = useRef();
   const [user, setUser] = useState({});
   
   // const [user] = useAuthState(auth);
   onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
   });
   const signUp = async() => {
      try {
         const user = await createUserWithEmailAndPassword(
            auth,
            LoginEmailRef.current.value,
            LoginPasswordRef.current.value
         );
         console.log(user);
      } catch (error) {
         console.error(error.message);
      }
   };

   const login = async () => {
      try {
         const user = await signInWithEmailAndPassword(
            auth,
            LoginEmailRef.current.value,
            LoginPasswordRef.current.value
         );
         console.log(user);
      } catch (error) {
         console.error(error.message);
      }
   };

   const logout = async () => {
      await signOut(auth);
   };

   const state = {
      SignUpEmailRef,
      SignUpPasswordRef,
      LoginEmailRef,
      LoginPasswordRef,
      login,
      signUp,
      logout,
      user,
   };
   return (
      <AuthContext.Provider value={state}>
         {props.children}
      </AuthContext.Provider>
   );
}
