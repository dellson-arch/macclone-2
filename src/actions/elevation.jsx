const zIndexConfig = {
  wallpaper: -1,
  "bootup-screen": 110,
  "context-menu": 100,
  "window-traffic-lights": 10,
  dock: 80,
  "dock-tooltip": 70,
  "system-updates-available": 60,
  "system-dialog": 90,
  "menubar-menu-parent": 160,
};

// Set all z-index variables on <body>
for (const [element, zIndexValue] of Object.entries(zIndexConfig)) {
  document.body.style.setProperty(`--system-z-index-${element}`, String(zIndexValue));
}

// Set z-index on a specific element
export function elevation(node, uiElement) {
  node.style.zIndex = `var(--system-z-index-${uiElement})`;
}
