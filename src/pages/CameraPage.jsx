import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/camera.css";

export default function CameraPage() {
  const videoRef = useRef(null);
  const [filter, setFilter] = useState("none");
  const navigate = useNavigate();

  const filters = [
    { name: "Normal", className: "none" },
    { name: "Warm", className: "warm" },
    { name: "Vintage", className: "vintage" },
    { name: "Retro", className: "retro" },
    { name: "Black & White", className: "bw" },
    { name: "Candy", className: "candy" },
    { name: "Gingerbread", className: "ginger" },
    { name: "Frosty Glow", className: "frosty" },
    { name: "Twinkle", className: "twinkle" },
  ];

  useEffect(() => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="camera-page">
      <h1 className="camera-header">🎄 Choose Your Christmas Filter 🎄</h1>

      <div className="camera-frame">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className={`camera-video ${filter}`}
        />
      </div>

      {/* FILTER PANEL */}
      <div className="filter-panel">
        {filters.map((f) => (
          <div
            key={f.name}
            className={`filter-thumb ${filter === f.className ? "active" : ""}`}
            onClick={() => setFilter(f.className)}
          >
            {f.name}
          </div>
        ))}
      </div>

      {/* NEXT BUTTON */}
      <button className="next-button" onClick={() => navigate("/photobooth", { state: { filter } })}>
        NEXT
      </button>
    </div>
  );
}
