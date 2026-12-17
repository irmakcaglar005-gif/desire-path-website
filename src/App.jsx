import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import Contact from "./components/Contact.jsx";
import DesirePath from "./components/DesirePath.jsx";
import Home from "./pages/Home.jsx";
import Game from "./pages/Game.jsx";
import People from "./pages/People.jsx";
import MapPage from "./pages/Map.jsx";
import Theory from "./pages/Theory.jsx";
import Experiences from "./pages/Experiences.jsx";
import NotFound from "./pages/NotFound.jsx";

const TITLES = { "/": "Home", "/game": "The Game", "/people": "People", "/map": "The Map", "/theory": "Theory", "/experiences": "Experiences & Awards" };

// Scroll to the top on page change, or to #anchor when the link has one.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = `${TITLES[pathname] ?? "Not found"} · Desire Path VIP`;
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Nav />
      <DesirePath />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/game" element={<Game />} />
          <Route path="/people" element={<People />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/theory" element={<Theory />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
