import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Nav() {
   const [navOpened, setNavOpened] = useState(false);

   const handleHamburgerClick = () => {
      setNavOpened(!navOpened);
   }
   
   return (
      <nav className="nav">
         <Link to="/" tabIndex={1}>
            <h1 className="logo">SaND MeetX</h1>
         </Link>
         <div className="nav-skipper" tabIndex={2}>
            Skip Navigation
         </div>

         <span className="material-icons hamburger" onClick={handleHamburgerClick} style={navOpened ? {transform: "rotateZ(180deg)"} : {transform: "rotateZ(360deg)"}}>{navOpened ? "close" : "menu"}</span>

         <ul className="nav-main-links" style={ navOpened ? {transform: "translateX(0%)"} : {transform: "translateX(100%)"} }>
            <li>
               <Link to="/home" tabIndex={3}>
                  Home
               </Link>
            </li>
            <li>
               <Link to="/about" tabIndex={4}>
                  About
               </Link>
            </li>
            <li>
               <Link to="/contact" tabIndex={5}>
                  Contact
               </Link>
            </li>
         </ul>

         <div className="nav-btns">
            <Link to="/login" className="nav-btn-primary" tabIndex={6}>
               Log in
            </Link>
            <Link to="/signup" className="nav-btn-secondary" tabIndex={7}>
               Sign Up
            </Link>
         </div>
      </nav>
   );
}