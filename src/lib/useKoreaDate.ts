"use client";

import { useEffect, useState } from "react";
import { koreaToday } from "./booking-inquiry";

// A static build can be served long after its build date. Keep the initial
// server and client markup identical, then track midnight in Korea.
export function useKoreaDate() {
  const [date, setDate] = useState("");
  useEffect(() => {
    let timer: number;
    function refresh() {
      const now = new Date();
      const today = koreaToday(now);
      setDate(today);
      const next = Date.parse(today + "T00:00:00+09:00") + 86400000;
      window.clearTimeout(timer);
      timer = window.setTimeout(refresh, next - now.getTime() + 100);
    }
    refresh();
    window.addEventListener("pageshow", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pageshow", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return date;
}
