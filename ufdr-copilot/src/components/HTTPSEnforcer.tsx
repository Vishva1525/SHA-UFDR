"use client";
import { useEffect } from "react";

export default function HTTPSEnforcer() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_FORCE_HTTPS === "true" && window.location.protocol !== "https:") {
      window.location.href = "https://" + window.location.host + window.location.pathname;
    }
  }, []);
  
  return null;
}
