import { BrowserRouter, Routes, Route } from "react-router-dom";
import BackgroundMusic from "./components/BackgroundMusic";
import LandingPage from "./pages/Landing";
import CameraPage from "./pages/CameraPage";
import PhotoboothPage from "./pages/PhotoBoothPage";
import StripPage from "./pages/StripPage";

export default function App() {
  return (
    <BrowserRouter>
      {/* MUSIC LIVES HERE */}
      <BackgroundMusic />

      {/* PAGES CHANGE BELOW */}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/camera" element={<CameraPage />} />
        <Route path="/photobooth" element={<PhotoboothPage />} />
        <Route path="/strip" element={<StripPage />} />
      </Routes>
    </BrowserRouter>
  );
}
