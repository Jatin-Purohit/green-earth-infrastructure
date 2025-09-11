import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Homepage from "./components/Homepage";
import Services from "./components/Services";
import LabTesting from "./components/LabTesting";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import WhatsAppButton from "./components/WhatsAppButton";
import "./App.css";
import ScrollToTop from "./components/scroll";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/services" element={<Services />} />
          <Route path="/lab-testing" element={<LabTesting />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <WhatsAppButton />
      </div>
    </Router>
  );
}

export default App;
