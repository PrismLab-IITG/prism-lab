import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "./Layout";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}
import { HomePage, LabDirectorPage, StudentsPage, AlumniPage, InfrastructurePage, ResearchPage, PublicationsPage, NewsPage, GalleryPage, WCSCS2027Page } from "./Pages";

function useTheme() {
  const [dark, setDark] = useState(() => localStorage.getItem("prism-theme") !== "light");
  useEffect(() => {
    document.body.classList.toggle("light", !dark);
    localStorage.setItem("prism-theme", dark ? "dark" : "light");
  }, [dark]);
  return [dark, setDark];
}

export default function App() {
  const [dark, setDark] = useTheme();
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar dark={dark} setDark={setDark} />
      <div style={{ paddingTop: 64 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/people/lab-director" element={<LabDirectorPage />} />
          <Route path="/people/students" element={<StudentsPage />} />
          <Route path="/people/alumni" element={<AlumniPage />} />
          <Route path="/infrastructure" element={<InfrastructurePage />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/publications" element={<PublicationsPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/wcscs-2027" element={<WCSCS2027Page />} />
          {/* <Route path="/gallery" element={<GalleryPage />} /> */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}
