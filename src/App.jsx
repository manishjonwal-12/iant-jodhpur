import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsappButton from "./components/WhatsappButton";

import Home from "./pages/Home";
import About from "./pages/About";
import CoursesPage from "./pages/CoursesPage";
import PlacementsPage from "./pages/PlacementsPage";
import GalleryPage from "./pages/GalleryPage";
import ContactPage from "./pages/ContactPage";

import FullStack from "./pages/Courses/FullStack";
import DataScience from "./pages/Courses/DataScience";
import CyberSecurity from "./pages/Courses/CyberSecurity";
import Python from "./pages/Courses/Python";
import AIML from "./pages/Courses/AIML";
import DigitalMarketing from "./pages/Courses/DigitalMarketing";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/placements" element={<PlacementsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />

        <Route path="/courses/full-stack" element={<FullStack />} />
        <Route path="/courses/data-science" element={<DataScience />} />
        <Route path="/courses/cyber-security" element={<CyberSecurity />} />
        <Route path="/courses/python" element={<Python />} />
        <Route path="/courses/ai-ml" element={<AIML />} />
        <Route path="/courses/digital-marketing" element={<DigitalMarketing />} />
        
      </Routes>

      <WhatsappButton />
      <Footer />
    </>
  );
}

export default App;

