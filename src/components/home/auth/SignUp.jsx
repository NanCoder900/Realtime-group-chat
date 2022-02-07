import React from "react";
import Auth from "./Auth";

export default function SignUp() {
   return (
      <div className="signup">
         <Auth authType="signup" />
      </div>
   );
}