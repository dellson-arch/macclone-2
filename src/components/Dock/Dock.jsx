import React, { useEffect, useRef, useState } from "react";
import { elevation } from "@/actions";
import { apps_config } from "@/configs/apps/apps-config";
import { apps } from "@/state/apps";
import { system_needs_update } from "@/state/system";
import { is_dock_hidden } from "@/state/dock";
import DockItem from "./DockItem";
import "./Dock.css";

const HIDDEN_DOCK_THRESHOLD = 30;

const Dock = () => {
  const [dockMouseX, setDockMouseX] = useState(null);
  const [bodyHeight, setBodyHeight] = useState(window.innerHeight);
  const [mouseY, setMouseY] = useState(0);
  const dockContainerRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setBodyHeight(window.innerHeight);
    const handleMouseMove = (e) => setMouseY(e.clientY);

    window.addEventListener("resize", handleResize);
    document.body.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", handleResize);
      document.body.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useEffect(() => {
    if (
      Math.abs(mouseY - bodyHeight) > dockContainerRef.current?.clientHeight
    ) {
      setDockMouseX(null);
    }

    if (dockMouseX !== null) {
      is_dock_hidden.value = false;
      return;
    }

    if (!Object.values(apps.fullscreen).some(Boolean)) {
      is_dock_hidden.value = false;
      return;
    }

    is_dock_hidden.value = Math.abs(mouseY - bodyHeight) > HIDDEN_DOCK_THRESHOLD;
  }, [mouseY, bodyHeight, dockMouseX]);

  return (
    <section
      className={`dock-container ${is_dock_hidden.value ? "dock-hidden" : ""}`}
      ref={dockContainerRef}
      data-elevation="dock"
    >
      <div
        className={`dock-el ${is_dock_hidden.value ? "hidden" : ""}`}
        onMouseMove={(e) => setDockMouseX(e.clientX)}
        onMouseLeave={() => setDockMouseX(null)}
      >
        {Object.entries(apps_config).map(([appID, config]) => (
          <React.Fragment key={appID}>
            {config.dock_breaks_before && (
              <div className="divider" aria-hidden="true"></div>
            )}
            <DockItem
              mouse_x={dockMouseX}
              app_id={appID}
              needs_update={system_needs_update.value}
            />
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default Dock;
