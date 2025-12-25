import { useLocation, useNavigate } from "react-router-dom";
import { useRef } from "react";
import "../styles/strip.css";

export default function StripPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const stripRef = useRef(null);

  const images = state?.images || [];

  const downloadStrip = async () => {
    const html2canvas = (await import("html2canvas")).default;
    const canvas = await html2canvas(stripRef.current, {
      backgroundColor: null,
      scale: 2,
    });

    const link = document.createElement("a");
    link.download = "photobooth-strip.jpg";
    link.href = canvas.toDataURL("image/jpeg", 1.0);
    link.click();
  };

  const timestamp = new Date().toLocaleString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
 });


  return (
    <div className="strip-page">
      <div className="strip-container">
        <div className="photo-strip tilted" ref={stripRef}>
            {images.map((img, idx) => (
                <div className="photo-frame" key={idx}>
                <img src={img} alt={`capture-${idx}`} />
                </div>
            ))}
            <div className="timestamp" data-text={timestamp}>
  {timestamp}
</div>
            {/* <div className="strip-footer">❄️ Online Photobooth</div> */}
        </div>

        <div className="strip-actions">
          <button onClick={downloadStrip}>DOWNLOAD</button>
          <button className="secondary" onClick={() => navigate("/")}>
            REVISIT BOOTH
          </button>
        </div>
      </div>
    </div>
  );
}
