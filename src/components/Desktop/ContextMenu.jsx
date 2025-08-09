import React, { useEffect, useState } from "react";
import { context_menu_config } from "@/configs/menu/context.menu.config";
import { preferences } from "@/state/preferences";
import "./ContextMenu.css";

const ContextMenu = ({ target_element }) => {
  const [xPos, setXPos] = useState(0);
  const [yPos, setYPos] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const handleContextMenu = (e) => {
    if (!target_element?.contains(e.target)) return setIsVisible(false);

    e.preventDefault();

    let x = e.pageX;
    let y = e.pageY;

    if (window.innerWidth - x < 250) x -= 250;
    if (window.innerHeight - y < 300) y -= 250;

    setXPos(x);
    setYPos(y);
    setIsVisible(true);
  };

  const hideMenu = () => setIsVisible(false);

  useEffect(() => {
    document.body.addEventListener("contextmenu", handleContextMenu);
    document.body.addEventListener("click", hideMenu);
    return () => {
      document.body.removeEventListener("contextmenu", handleContextMenu);
      document.body.removeEventListener("click", hideMenu);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`container ${preferences.theme.scheme === "dark" ? "dark" : ""}`}
      style={{ transform: `translate(${xPos}px, ${yPos}px)` }}
    >
      {Object.values(context_menu_config.default).map((item, index) => (
        <React.Fragment key={index}>
          <button className="menu-item">{item.title}</button>
          {item.breakAfter && <div className="divider"></div>}
        </React.Fragment>
      ))}
    </div>
  );
};

export default ContextMenu;