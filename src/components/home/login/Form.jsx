import React from "react";

function Feild({name, type, placeholder}) {
   return (
      <div className="field">
         <input type={type} name={name} id={name} placeholder={placeholder} />
         <label htmlFor={name}></label>
      </div>
   );
}

export default function Form({ type }) {
   return (
      <form className="login-form">
         <h1>{type === "login" ? "Welcome back!" : "New here?"}</h1>

         <Feild name="username" type="text" placeholder="Enter you username/email here" />
         <Feild name="password" type="password" placeholder="Enter your password here" />
      </form>
   );
}
