import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/photobooth.css";
import shutterSound from "../assets/capture.mp3";


export default function PhotoboothPage() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const flashRef = useRef(null);
  const navigate = useNavigate();

  const { state } = useLocation();
  const selectedFilter = state?.filter || "";

  const [countdown, setCountdown] = useState(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const capturedImages = useRef([]);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
      videoRef.current.srcObject = stream;
    });
  }, []);

  const triggerFlash = () => {
    flashRef.current.classList.add("flash");
    setTimeout(() => flashRef.current.classList.remove("flash"), 150);
  };

  const captureImage = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.filter = getComputedStyle(video).filter;
    ctx.drawImage(video, 0, 0);

    capturedImages.current.push(canvas.toDataURL("image/jpeg"));
  };

  const startCaptureSequence = async () => {
    if (isCapturing) return;
    setIsCapturing(true);

    for (let shot = 0; shot < 3; shot++) {
      for (let i = 3; i > 0; i--) {
        setCountdown(i);
        await new Promise(r => setTimeout(r, 1000));
      }

      setCountdown("SMILE!");
      new Audio(shutterSound).play();
      triggerFlash();
      captureImage();

      await new Promise(r => setTimeout(r, 800));
      setCountdown(null);
    }

    setIsCapturing(false);

    console.log("Captured:", capturedImages.current);

    navigate("/strip", {
        state: {
        images: capturedImages.current,
        },
    });
    // later → navigate to final strip page
  };
  return (
    <div className="photobooth-container">
      {/* LEFT SIDEBAR */}
      <div className="sidebar">
        <button className="capture-button" onClick={startCaptureSequence}>
          CAPTURE
        </button>
        {countdown && <div className="countdown">{countdown}</div>}
      </div>

      {/* RIGHT CAMERA AREA */}
      <div className="camera-area">
        <div className="camera-frame">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className={`camera-video ${selectedFilter}`}
          />
          <div className="flash-overlay" ref={flashRef}></div>
        </div>
      </div>

      <canvas ref={canvasRef} style={{ display: "none" }} />
    </div>
  );
}
