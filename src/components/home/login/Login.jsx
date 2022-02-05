import React, { useContext } from "react";
import Form from "./Form";


export default function Login({ type }) {
   return (
      <div className="login">
         <Form type={type} />
      </div>
   );
}
