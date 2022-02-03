import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App";
import Header from "./components/home/header/Header";
import About from "./components/home/about/About";
import Contact from "./components/home/contact/Contact";
import Login from "./components/home/login/Login";
import NotFound from "./components/NotFound"

ReactDOM.render(
   <React.StrictMode>
      <BrowserRouter>
         <Routes>
            <Route path="/" element={<App />}></Route>

            <Route path="home" element={<Header />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="login" element={<Login type="login" />} />
            <Route path="signup" element={<Login type="signup" />} />

            <Route
               path="*"
               element={<NotFound />}
            />
         </Routes>
      </BrowserRouter>
   </React.StrictMode>,
   document.getElementById("root")
);
