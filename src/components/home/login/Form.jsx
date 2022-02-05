import React from "react";
import { useAuthContext as AC } from "../../../AuthState";

function Feild({ type, name, placeholder }) {
   return (
      <div className="field">
         <input type={type} name={name} id={name} placeholder={placeholder} />
         <label htmlFor={name}></label>
      </div>
   );
}

export default function Form({ type }) {
   return (
      <form className="login-form" onSubmit={type !== "login" ? AC.signUp : AC.login}>
         <h1>{type === "login" ? "Welcome back!!" : "New here??"}</h1>

         <Feild
            name="username"
            type="email"
            placeholder="Enter you email here"
            ref={type !== "login" ? AC.SignUpEmailRef : AC.LoginEmailRef}
         />
         <Feild
            name="password"
            type="password"
            placeholder="Enter your password here"
            ref={type !== "login" ? AC.SignUpPasswordRef : AC.LoginPasswordRef}
         />

         <button type="submit">
            {type !== "login" ? "Sign Up" : "Login"}
         </button>

         {AC.user || "NO"}
      </form>
   );
}