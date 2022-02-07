import React, { useRef, forwardRef, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";

const Feild = forwardRef(({ inputType, id, placeholder }, ref) => {
   return (
      <div className="field">
         <input
            type={inputType}
            name={id}
            id={id}
            placeholder={placeholder}
            ref={ref}
         />
         <label htmlFor={id}></label>
      </div>
   );
});

export default function Auth({ authType }) {
   const emailRef = useRef();
   const passwordRef = useRef();
   const { login, signUp, currentUser } = useAuth();
   const [error, setError] = useState("");
   const [loading, setLoading] = useState(false);

   async function handleSubmit(e) {
      e.preventDefault();
      const email = emailRef.current.value;
      const password = passwordRef.current.value;

      try {
         setError("");
         setLoading(true);
         if (authType === "login") {
            await login(email, password);
         } else {
            await signUp(email, password);
         }
      } catch(error) {
         setError(`Failed to log in - ${error.message}`);
      }
      setLoading(false);
   }

   return (
      <form className="login-form" onSubmit={(e) => handleSubmit(e)}>
         {error && error}
         <h1>{authType === "login" ? "Welcome back!!" : "New here??"}</h1>

         <Feild
            id="email"
            inputType="email"
            placeholder="Enter you email here"
            ref={emailRef}
         />

         <Feild
            id="password"
            inputType="password"
            placeholder="Enter your password here"
            ref={passwordRef}
         />

         <button type="submit" disabled={loading}>
            {authType === "login" ? "Login" : "Sign Up"}
         </button>
         {currentUser && currentUser.email}
      </form>
   );
}