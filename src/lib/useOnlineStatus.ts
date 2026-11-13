"use client";

import { useEffect, useState } from "react";

export type Connectivity = "online" | "offline";

export function useOnlineStatus(): Connectivity {
  const [status, setStatus] = useState<Connectivity>("online");

  useEffect(() => {
    const update = () => setStatus(navigator.onLine ? "online" : "offline");
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  return status;
}
