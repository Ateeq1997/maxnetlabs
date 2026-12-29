"use client";

import * as React from "react";

import { OPEN_APPLY_EVENT, openApply } from "@/lib/experience-store";

/**
 * Downloads the Apply questionnaire the first time someone opens it, so its
 * code (and its validation library) never slows down an ordinary page view.
 */
function ApplyPanelLoader() {
  const [Panel, setPanel] = React.useState<React.ComponentType | null>(null);

  React.useEffect(() => {
    if (Panel) {
      // The panel's own listener is attached by now: repeat the first click.
      openApply();
      return;
    }
    const onOpen = () => {
      import("./apply-panel")
        .then((mod) => setPanel(() => mod.ApplyPanel))
        .catch(() => window.location.assign("/contact"));
    };
    window.addEventListener(OPEN_APPLY_EVENT, onOpen, { once: true });
    return () => window.removeEventListener(OPEN_APPLY_EVENT, onOpen);
  }, [Panel]);

  return Panel ? <Panel /> : null;
}

export { ApplyPanelLoader };
