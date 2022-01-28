import React, { useState, useEffect } from "react";

export default function Nav() {
   const [navOpened, setNavOpened] = useState(false);

   const navMainLinksStyles = {};

   const handleHamburgerClick = () => {
      setNavOpened(!navOpened);
   }

   // useEffect(() => {
   //    switch (navOpened) {
   //       case true:
   //          navMainLinksStyles = {transform: tran}
   //          break;
      
   //       default:
   //          break;
   //    }
   // }, [navOpened])

   return (
      <nav className="nav">
         <a href="/" tabIndex={1}>
            <h1 className="logo">SaND MeetX</h1>
         </a>
         <div className="nav-skipper" tabIndex={2}>
            Skip Navigation
         </div>

         <span className="material-icons hamburger" onClick={handleHamburgerClick}>{navOpened ? "close" : "menu"}</span>

         <ul className="nav-main-links" style={ navOpened ? {transform: "translateX(0%)"} : {transform: "translateX(100%)"} }>
            <li>
               <a href="/" tabIndex={3}>
                  Home
               </a>
            </li>
            <li>
               <a href="/" tabIndex={4}>
                  About
               </a>
            </li>
            <li>
               <a href="/" tabIndex={5}>
                  Contact
               </a>
            </li>
         </ul>

         <div className="nav-btns">
            <button className="nav-btn-primary" tabIndex={6}>
               Log in
            </button>
            <button className="nav-btn-secondary" tabIndex={7}>
               Sign Up
            </button>
         </div>
      </nav>
   );
}
