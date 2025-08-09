import React from "react";
import CloseIcon from "@/components/SVG/traffic-lights/CloseSVG";
import GreenLight from "@/components/SVG/traffic-lights/GreenLight";
import MinimizeSvg from "@/components/SVG/traffic-lights/MinimizeSVG";
import { apps_config } from "@/configs/apps/apps-config";
import { apps } from "@/state/apps"; // Assumes apps is a JS object or context

import "./TrafficLights.css"; // Move Svelte styles here as a CSS file

const TrafficLights = ({ app_id, on_close_app, on_maximize_click }) => {
  const isUnfocused = apps.active !== app_id;

  return (
    <div className={`container ${isUnfocused ? "unfocused" : ""}`}>
      <button className="close-light" onClick={on_close_app}>
        <CloseIcon />
      </button>
      <button className="minimize-light">
        <MinimizeSvg />
      </button>
      <button className="stretch-light" onClick={on_maximize_click}>
        <GreenLight expandable={apps_config[app_id].expandable} />
      </button>
    </div>
  );
};

export default TrafficLights;
