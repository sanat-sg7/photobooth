import { useEffect, useRef } from "react";

export default function BackgroundMusic() {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    audio.volume = 0;
    audio.play();

    // Fade in
    let vol = 0;
    const fadeIn = setInterval(() => {
      vol += 0.0005;
      if (vol >= 0.0085) {
        vol = 0.0085;
        clearInterval(fadeIn);
      }
      audio.volume = vol;
    }, 100);

    // Fade out before ending
    audio.addEventListener("timeupdate", () => {
      if (audio.duration - audio.currentTime < 2) {
        audio.volume = Math.max(0, audio.volume - 0.0005);
      }
    });

    return () => {
      audio.pause();
    };
  }, []);

  return (
    <audio
      ref={audioRef}
      src="/music.mp3"
      loop
    />
  );
}
