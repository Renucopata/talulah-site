"use client";

import { useEffect, useState } from "react";
import { laPazNow, openStatus, type OpenStatus } from "./hours";

/** Live open/closed status. `null` until mounted, so server and client markup match. */
export function useOpenStatus() {
  const [state, setState] = useState<{ status: OpenStatus; day: number } | null>(null);
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setState({ status: openStatus(now), day: laPazNow(now).day });
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return state;
}
