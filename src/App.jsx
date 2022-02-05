import "./sass/app.scss";
import Header from "./components/home/header/Header";
import About from "./components/home/about/About";
import Contact from "./components/home/contact/Contact";
import Login from "./components/home/login/Login";
import NotFound from "./components/NotFound";
import { AuthProvider } from "./AuthState";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
   return (
      <AuthProvider>
         <Router>
            <Routes>
               <Route path="/" element={<Header />} />
               <Route path="home" element={<Header />} />
               <Route path="about" element={<About />} />
               <Route path="contact" element={<Contact />} />
               <Route path="login" element={<Login type="login" />} />
               <Route path="signup" element={<Login type="signup" />} />

               <Route path="*" element={<NotFound />} />
            </Routes>
         </Router>
      </AuthProvider>
   );
}

export default App;
