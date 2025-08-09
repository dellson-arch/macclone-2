import React, { useEffect, useRef } from "react";
import { useRegisterSW } from "virtual:pwa-register/react";
import { system_needs_update } from "@/state/system";
import SystemDialog from "../SystemUI/SystemDialog";
import "./SystemUpdate.css";

const SystemUpdate = () => {
  const dialogRef = useRef(null);
  const buildDate = "__DATE__";

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(swr) {
      console.log(`SW registered: ${swr}`);
    },
    onRegisterError(error) {
      console.log("SW registration error", error);
    },
  });

  useEffect(() => {
    if (needRefresh) {
      dialogRef.current?.open();
    }
  }, [needRefresh]);

  useEffect(() => {
    system_needs_update.value = needRefresh;
  }, [needRefresh]);

  const close = () => {
    dialogRef.current?.close();
    setNeedRefresh(false);
  };

  const handleUpdateApp = async () => {
    updateServiceWorker();
  };

  return (
    <>
      <SystemDialog ref={dialogRef}>
        <section className="system-update-section">
          <img
            width="128"
            height="128"
            src="/app-icons/system-preferences/256.webp"
            alt="AppStore app"
            draggable="false"
          />

          <h3>Updates Available</h3>
          <p>Do you want to restart to install these updates now?</p>

          <div className="buttons">
            <button onClick={close}>Later</button>
            <button className="confirm" onClick={handleUpdateApp}>Update</button>
          </div>
        </section>
      </SystemDialog>

      <div className="pwa-date">{buildDate}</div>
    </>
  );
};

export default SystemUpdate;
