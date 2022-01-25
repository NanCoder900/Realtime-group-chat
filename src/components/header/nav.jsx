import React from "react";

export default function Nav() {
   return (
      <nav className="nav">
         <h1 className="logo"><a href="/" tabIndex={1}>SaND MeetX</a></h1>
         <span className="nav-skipper" tabIndex={2}>Skip Navigation</span>

         <ul className="nav-main-links">
            <li>
               <a href="/" tabIndex={3}>Home</a>
            </li>
            <li>
               <a href="/" tabIndex={4}>About</a>
            </li>
            <li>
               <a href="/" tabIndex={5}>Contact</a>
            </li>
         </ul>

         <div className="nav-btns">
         <button className="nav-btn-primary" tabIndex={6}>Log in</button>
         <button className="nav-btn-secondary" tabIndex={7}>Sign Up</button>
         </div>
      </nav>
   );
}
