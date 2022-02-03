import React from "react";
import { Link } from "react-router-dom";

export default function Banner() {
   return (
      <div className="banner">
         <h2>
            A free platform to chat, meet, share your feelings and collaborate
            with your teammates!
         </h2>
         
         <div className="banner-btn" tabIndex={8}>
            Begin the journey
            <div className="material-icons right-arrow">arrow_right_alt</div>
         </div>

         <p>You first need to <Link to="/login">login</Link> / <Link to="/signup">sign up</Link> to use our service.</p>

      </div>
   );
}
