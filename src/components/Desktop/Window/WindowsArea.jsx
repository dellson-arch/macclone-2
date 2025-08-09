import React, { useEffect, useState, Suspense, lazy } from "react";
import { apps_config } from "@/configs/apps/apps-config";
import { apps } from "@/state/apps";
import "./WindowsArea.css";

const WindowsArea = () => {
  const [_, forceUpdate] = useState({});

  // Equivalent to reactive statement: apps.active -> apps.active_z_index += 2
  useEffect(() => {
    apps.active;
    apps.active_z_index += 2;
    forceUpdate({}); // Trigger rerender if necessary
  }, [apps.active]);

  useEffect(() => {
    const zIndices = Object.values(apps.z_indices);
    if (!zIndices.some((z) => z > 50)) return;

    const lowest = Math.min(...[...new Set(zIndices)].filter((val) => val !== 0));
    apps.active_z_index -= lowest;

    for (const app of Object.keys(apps.z_indices)) {
      if (apps.z_indices[app] >= lowest) {
        apps.z_indices[app] -= lowest;
      }
    }
    forceUpdate({});
  }, [apps.z_indices]);

  return (
    <section id="windows-area">
      {Object.keys(apps_config).map((app_id) => {
        const shouldRender = apps.open[app_id] && apps_config[app_id].should_open_window;
        if (!shouldRender) return null;

        const Window = lazy(() => import("./Window"));

        return (
          <Suspense fallback={<div>Loading...</div>} key={app_id}>
            <Window app_id={app_id} />
          </Suspense>
        );
      })}
    </section>
  );
};

export default WindowsArea;