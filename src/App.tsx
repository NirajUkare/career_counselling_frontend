import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import NewsTicker from './components/NewsTicker';
import Footer from './components/Footer';
import Home from './pages/Home';
import Students from './pages/Students';
import Parents from './pages/Parents';
import MeetMentor from './pages/MeetMentor';
import CAPTools from './pages/CAPTools';
import CAPGuidance from './pages/CAPGuidance';
import CollegesBranches from './pages/CollegesBranches';
import Packages from './pages/Packages';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <div className="pt-[72px]">
        <NewsTicker />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/students" element={<Students />} />
            <Route path="/parents" element={<Parents />} />
            <Route path="/mentor" element={<MeetMentor />} />
            <Route path="/cap-tools" element={<CAPTools />} />
            <Route path="/cap-guidance" element={<CAPGuidance />} />
            <Route path="/colleges" element={<CollegesBranches />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
