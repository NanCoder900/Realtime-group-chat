import React, { useRef, forwardRef, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import { faFacebookSquare, faGithub, faMicrosoft } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import googleLogo from "../../../../Assets/Graphics/google_logo.png";
import "../../../sass/components/auth/_auth.scss";
import { faLitecoinSign, faRightToBracket } from "@fortawesome/free-solid-svg-icons";

const Feild = forwardRef(({ inputType, id, placeholder, name }, ref) => {
   return (
      <div className="field">
         <input
            type={inputType}
            name={id}
            id={id}
            placeholder=" "
            ref={ref}
            required={true}
         />
         <label htmlFor={id} className="label-name">
            <span className="content-name">{name}</span>
         </label>
      </div>
   );
});

export default function Auth({ authType }) {
   const emailRef = useRef();
   const passwordRef = useRef();
   const { login, signUp, currentUser, authWithGithub, authWithGoogle, authWithFacebook } = useAuth();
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
      } catch (error) {
         setError(`Failed to log in - ${error.message}`);
      }
      setLoading(false);
   }

   async function handleAuthWithGithub(e) {
      try {
         e.preventDefault();
         await authWithGithub();
      } catch (error) {
         setError(`Failed to log in - ${error.message}`);
      }
   }

   async function handleAuthWithGoogle(e) {
      try {
         e.preventDefault();
         await authWithGoogle();
      } catch (error) {
         setError(`Failed to log in - ${error.message}`);
      }
   }

   async function handleAuthWithFacebook(e) {
      try {
         e.preventDefault();
         await authWithFacebook();
      } catch (error) {
         setError(`Failed to log in - ${error.message}`);
      }
   }

   return (
      <div className="wrapper">
      <h1><strong>SaND Community</strong> - One account for all our services</h1>
      <div className="container">
         <form className="form" onSubmit={(e) => handleSubmit(e)}>

            <h2>Sign {authType === "login" ? "in" : "up"} With</h2>

            <div className="error" style={{opacity: error ? 1: 0}}>{error || "Failed to log in - Firebase: Error (auth/user-not-found)"
            // Dummy text
            }</div>

            <div className="auth-btns-cont">
               <button className="btn btn-facebook" onClick={e => handleAuthWithFacebook(e)}>
                  <FontAwesomeIcon icon={faMicrosoft} /> Microsoft Account
               </button>
               <button className="btn btn-google" onClick={e => handleAuthWithGoogle(e)}>
                  <img src={googleLogo} alt="G" className="google-logo" />{" "}
                  Google Account
               </button>
               <button className="btn btn-github" onClick={e => handleAuthWithGithub(e)}>
                  <FontAwesomeIcon icon={faGithub} /> Github Account
               </button>
            </div>

            <div style={{textAlign: "center", fontWeight: "500", fontSize: "1.2rem", marginBlock: "4vh 2vh"}}>OR</div>

            
            <div className="field-group">
               <Feild
                  id="email"
                  inputType="email"
                  ref={emailRef}
                  name="Email"
               />
               <Feild
                
                  id="password"
                  inputType="password"
                  ref={passwordRef}
                  name="Password"
               />
            </div>
            <button type="submit" disabled={loading} className="btn btn-submit">
            <FontAwesomeIcon icon={faRightToBracket} />  {authType === "login" ? "Login" : "Sign Up"}
            </button>
            {currentUser && currentUser.email}
         </form>
      </div>
      </div>
   );
}
