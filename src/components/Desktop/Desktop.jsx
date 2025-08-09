import React, { useRef, useEffect } from "react";
import Dock from "../Dock/Dock";
import TopBar from "../TopBar/TopBar";
import Wallpaper from "../apps/WallpaperApp/Wallpaper";
import BootupScreen from "./BootupScreen";
import ContextMenu from "./ContextMenu";
import SystemUpdate from "./SystemUpdate";
import WindowsArea from "./Window/WindowsArea";
import "./Desktop.css";

const Desktop = () => {
  const mainEl = useRef(null);

  useEffect(() => {
    const isMac = /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform);
    if (!isMac) {
      Promise.all([
        import("@fontsource/inter/latin-ext-300.css"),
        import("@fontsource/inter/latin-ext-400.css"),
        import("@fontsource/inter/latin-ext-500.css"),
        import("@fontsource/inter/latin-ext-600.css"),
      ]);
    }
  }, []);

  return (
    <div ref={mainEl} className="container">
      <main>
        <TopBar />
        <WindowsArea />
        <Dock />
      </main>

      <Wallpaper />
      <BootupScreen />
      <SystemUpdate />

      <ContextMenu target_element={mainEl.current} />
    </div>
  );
};

export default Desktop;
