import { useEffect, useRef, useState } from "react";
import { apps_config } from "@/configs/apps-config";
import { apps } from "@/state/apps"; // Replace with correct state/store management (e.g., Redux, Zustand)
import { preferences } from "@/state/preferences"; // Replace as needed
import classNames from "classnames";
import "./DockItem.css";

const baseWidth = 57.6;
const distanceLimit = baseWidth * 6;
const beyondDistanceLimit = distanceLimit + 1;

const distanceInput = [
  -distanceLimit,
  -distanceLimit / 1.25,
  -distanceLimit / 2,
  0,
  distanceLimit / 2,
  distanceLimit / 1.25,
  distanceLimit,
];

const widthOutput = [
  baseWidth,
  baseWidth * 1.1,
  baseWidth * 1.414,
  baseWidth * 2,
  baseWidth * 1.414,
  baseWidth * 1.1,
  baseWidth,
];

function interpolate(input, output, x) {
  if (x <= input[0]) return output[0];
  if (x >= input[input.length - 1]) return output[output.length - 1];

  for (let i = 0; i < input.length - 1; i++) {
    if (x >= input[i] && x <= input[i + 1]) {
      const progress = (x - input[i]) / (input[i + 1] - input[i]);
      return output[i] + progress * (output[i + 1] - output[i]);
    }
  }
  return baseWidth;
}

export default function DockItem({ mouse_x, app_id, needs_update = false }) {
  const [distance, setDistance] = useState(beyondDistanceLimit);
  const [width, setWidth] = useState(baseWidth);
  const [bounce, setBounce] = useState(0);
  const imageRef = useRef(null);

  const appConfig = apps_config[app_id];
  const isAppStore = app_id === "appstore";
  const showBadge = isAppStore && needs_update;

  const title = appConfig.title;
  const shouldOpenWindow = appConfig.should_open_window;
  const externalAction = appConfig.external_action;

  useEffect(() => {
    const animate = () => {
      if (imageRef.current && mouse_x !== null) {
        const rect = imageRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const delta = mouse_x - centerX;
        setDistance(delta);
      } else {
        setDistance(beyondDistanceLimit);
      }
    };

    if (!preferences.reduced_motion && !apps.is_being_dragged) {
      const raf = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(raf);
    }
  }, [mouse_x]);

  useEffect(() => {
    setWidth(interpolate(distanceInput, widthOutput, distance));
  }, [distance]);

  useEffect(() => {
    if (showBadge) {
      triggerBounce();
    }
  }, [showBadge]);

  const triggerBounce = async () => {
    setBounce(-40);
    setTimeout(() => setBounce(0), 400); // simple bounce animation
  };

  const openApp = (e) => {
    if (!shouldOpenWindow) return externalAction?.(e);
    const alreadyOpen = apps.open[app_id];
    apps.open[app_id] = true;
    apps.active = app_id;
    if (!alreadyOpen) triggerBounce();
  };

  return (
    <button
      onClick={openApp}
      aria-label={`Launch ${title} app`}
      className={classNames("dock-open-app-button", app_id)}
    >
      <p
        className={classNames(
          "tooltip",
          {
            "tooltip-enabled": !apps.is_being_dragged,
            dark: preferences.theme.scheme === "dark",
          }
        )}
        style={{
          top: preferences.reduced_motion ? "-50px" : "-35%",
          transform: `translate(0, ${bounce}px)`,
        }}
      >
        {title}
      </p>

      <span style={{ transform: `translate(0, ${bounce}px)` }}>
        <img
          ref={imageRef}
          src={`/app-icons/${app_id}/256.webp`}
          alt={`${title} app`}
          style={{ width: `${width / 16}rem` }}
          draggable="false"
        />
      </span>

      <div className="dot" style={{ "--opacity": apps.open[app_id] ? 1 : 0 }} />

      {showBadge && (
        <div
          className="pwa-badge"
          style={{ transform: `scale(${width / baseWidth})` }}
        >
          1
        </div>
      )}
    </button>
  );
}
