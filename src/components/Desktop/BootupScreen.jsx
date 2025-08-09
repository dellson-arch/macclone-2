import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import AppleIcon from "~icons/mdi/apple"; // Ensure this is compatible or replace with SVG/component
import { sleep } from "@/helpers/sleep";
import "./BootupScreen.css";

const BootupScreen = () => {
  const [hiddenSplashScreen, setHiddenSplashScreen] = useState(false);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const animate = async () => {
      setProgress(0);
      await sleep(3000);
      setHiddenSplashScreen(true);
    };
    animate();
  }, []);

  if (hiddenSplashScreen || import.meta.env.DEV) return null;

  return (
    <div className="splash-screen">
      <AppleIcon />

      <div
        className="progress"
        role="progressbar"
        aria-valuenow={100 - progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext="Loading up macOS Web"
      >
        <div
          className="indicator"
          style={{ transform: `translateX(-${progress}%)` }}
        ></div>
      </div>
    </div>
  );
};

export default BootupScreen;

// Note: Audio iframe is handled below
export const StartupAudio = () => {
  if (import.meta.env.PROD) {
    return (
      <iframe
        id="audio"
        src="/sounds/mac-startup-sound.mp3"
        allow="autoplay"
        title="hello"
        style={{ display: "none", position: "absolute", zIndex: -9999 }}
      />
    );
  }
  return null;
};
