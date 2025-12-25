import { useNavigate } from "react-router-dom";
import "../styles/landing.css";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      {/* LEFT — COIN */}
      <div
        className="coin-section"
        onClick={() => navigate("/camera")}
      >
        <div className="coin"></div>
        <div className="coin-text">INSERT COIN</div>
      </div>

      {/* RIGHT — DISPLAY */}
      <div className="display-section">
        <div className="christmas-text">
          Merry Christmas
        </div>
        <div className="app-title">
          Welcome to the Online Photobooth
        </div>
      </div>
    </div>
  );
}
