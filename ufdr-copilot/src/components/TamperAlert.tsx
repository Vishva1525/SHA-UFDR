"use client";
import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";

export default function TamperAlert() {
  const [tampered, setTampered] = useState(false);
  
  useEffect(() => {
    const seal = localStorage.getItem("ufdr_system_integrity");
    if (!seal) {
      localStorage.setItem("ufdr_system_integrity", btoa(Date.now().toString()));
    } else {
      try {
        const decoded = parseInt(atob(seal));
        if (Date.now() - decoded > 1000 * 60 * 60 * 24 * 30) { // older than 30 days
          setTampered(true);
        }
      } catch {
        setTampered(true);
      }
    }
  }, []);

  if (!tampered) return null;
  
  return (
    <Box sx={{
      position: "fixed",
      top: 0,
      width: "100%",
      bgcolor: "red",
      color: "white",
      p: 1,
      textAlign: "center",
      zIndex: 9999
    }}>
      <Typography variant="body2">
        ⚠️ System integrity check failed. Please verify deployment authenticity.
      </Typography>
    </Box>
  );
}
