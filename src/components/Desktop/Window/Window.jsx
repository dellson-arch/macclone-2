import React, { useEffect, useRef, useState } from "react";
import { sineInOut } from "svelte/easing"; // Replace with suitable easing if needed
import { apps_config } from "@/configs/apps/apps-config";
import { rand_int } from "@/helpers/random";
import { sleep } from "@/helpers/sleep";
import { apps } from "@/state/apps";
import { preferences } from "@/state/preferences";
import AppNexus from "../../apps/AppNexus";
import TrafficLights from "./TrafficLights";
import "./AppWindow.css";

const Window = ({ app_id }) => {
  const [draggingEnabled, setDraggingEnabled] = useState(true);
  const [isMaximized, setIsMaximized] = useState(false);
  const [minimizedTransform, setMinimizedTransform] = useState("");
  const windowEl = useRef(null);

  const { height, width } = apps_config[app_id];
  const remModifier = +height * 1.2 >= window.innerHeight ? 24 : 16;

  const randX = rand_int(-600, 600);
  const randY = rand_int(-100, 100);
  const defaultPosition = {
    x: (document.body.clientWidth / 2 + randX) / 2,
    y: (100 + randY) / 2,
  };

  useEffect(() => {
    if (apps.active === app_id) {
      apps.z_indices[app_id] = apps.active_z_index;
    }
  }, [apps.active_z_index, app_id]);

  useEffect(() => {
    windowEl.current?.focus();
  }, []);

  const focusApp = () => {
    apps.active = app_id;
  };

  const maximizeApp = async () => {
    if (!preferences.reduced_motion) {
      windowEl.current.style.transition = "height 0.3s ease, width 0.3s ease, transform 0.3s ease";
    }

    if (!isMaximized) {
      setDraggingEnabled(false);
      setMinimizedTransform(windowEl.current.style.transform);
      windowEl.current.style.transform = `translate(0px, 0px)`;
      windowEl.current.style.width = `100%`;
      windowEl.current.style.height = "calc(100vh - 1.7rem)";
    } else {
      setDraggingEnabled(true);
      windowEl.current.style.transform = minimizedTransform;
      windowEl.current.style.width = `${+width / remModifier}rem`;
      windowEl.current.style.height = `${+height / remModifier}rem`;
    }

    setIsMaximized(!isMaximized);
    apps.fullscreen[app_id] = !isMaximized;

    await sleep(300);

    if (!preferences.reduced_motion) {
      windowEl.current.style.transition = "";
    }
  };

  const closeApp = () => {
    apps.open[app_id] = false;
    apps.fullscreen[app_id] = false;
  };

  const onAppDragStart = () => {
    focusApp();
    apps.is_being_dragged = true;
  };

  const onAppDragEnd = () => {
    apps.is_being_dragged = false;
  };

  return (
    <section
      role="application"
      className={`container ${preferences.theme.scheme === "dark" ? "dark" : ""} ${apps.active === app_id ? "active" : ""}`}
      style={{
        width: `${+width / remModifier}rem`,
        height: `${+height / remModifier}rem`,
        zIndex: apps.z_indices[app_id],
      }}
      tabIndex={-1}
      ref={windowEl}
      onClick={focusApp}
      onKeyDown={() => {}}
    >
      <div className={`tl-container ${app_id}`}>
        <TrafficLights
          app_id={app_id}
          on_maximize_click={maximizeApp}
          on_close_app={closeApp}
        />
      </div>

      <AppNexus app_id={app_id} is_being_dragged={apps.is_being_dragged} />
    </section>
  );
};

export default Window;
