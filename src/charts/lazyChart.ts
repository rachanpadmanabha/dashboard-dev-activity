import { ComponentType, lazy } from "react";

/** Canvas text doesn't reflow when a web font arrives, so wait for the font too. */
export const lazyChart = (load: () => Promise<{ default: ComponentType }>) =>
  lazy(() =>
    Promise.all([
      load(),
      document.fonts?.load('12px "IBM Plex Sans"').catch(() => []),
    ]).then(([module]) => module)
  );
