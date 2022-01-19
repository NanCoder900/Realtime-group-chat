import React from "react";

export default function Nav() {
   return (
      <nav className="flex inner">
         <h1 className="logo">SaND MeetX</h1>

         <ul className="nav-main-links flex outer">
            <li>
               <a href="/">Home</a>
            </li>
            <li>
               <a href="/">About</a>
            </li>
            <li>
               <a href="/">Contact</a>
            </li>
         </ul>

         <div className="nav-btns">
         <button className="btn nav-btn-primary">Log in</button>
         <button className="btn nav-btn-secondary">Sign Up</button>
         </div>
      </nav>
   );
}
