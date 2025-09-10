import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Admission from "./pages/Admission/Admission";
import Academics from "./pages/Academics/Academics";
import Facilities from "./pages/Facilities/Facilities";
import Gallery from "./pages/Gallery/Gallery";
import Contact from "./pages/Contact/Contact";
import NotFound from "./pages/NotFound";

// 🔹 New Imports
import AimsObjectives from "./pages/AimsObjectives/AimsObjectives";
import DirectorsDesk from "./pages/DirectorsDesk/DirectorsDesk";
import PrincipalDesk from "./pages/PrincipalDesk/PrincipalDesk";
import Team from "./pages/Team/Team";   // 👈 नया जोड़ा
import Booklist from "./pages/Booklist/Booklist";
import Public from "./pages/Public";




function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />

          {/* 🔹 New Routes */}
          <Route path="/aims-objectives" element={<AimsObjectives />} />
          <Route path="/directors-desk" element={<DirectorsDesk />} />
          <Route path="/principal-desk" element={<PrincipalDesk />} />
          <Route path="/team" element={<Team />} />   {/* ✅ Team Page */}
          <Route path="/booklist" element={<Booklist />} />
          <Route path="/public" element={<Public />} />




          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
