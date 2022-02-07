import "./sass/app.scss";
import Header from "./components/home/header/Header";
import About from "./components/home/about/About";
import Contact from "./components/home/contact/Contact";
import NotFound from "./components/NotFound";
import { AuthProvider } from "./contexts/AuthContext";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignUp from "./components/home/auth/SignUp";
import Login from "./components/home/auth/Login";

function App() {
   return (
      <AuthProvider>
         <Router>
            <Routes>
               <Route path="/" element={<Header />} />
               <Route path="home" element={<Header />} />
               <Route path="about" element={<About />} />
               <Route path="contact" element={<Contact />} />
               <Route path="/login" element={<Login />} />
               <Route path="/signup" element={<SignUp />} />

               <Route path="*" element={<NotFound />} />
            </Routes>
         </Router>
      </AuthProvider>
   );
}

export default App;
