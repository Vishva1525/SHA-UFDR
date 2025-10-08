"use client";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { clearSession } from "@/utils/auth";

export function HeaderBar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    clearSession();
    router.push("/login");
  };

  const links = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/search", label: "Search" },
    { href: "/ingestion", label: "Ingestion" },
    { href: "/reports", label: "Reports" },
    { href: "/entities", label: "Entities" },
    { href: "/workspace", label: "Workspace" },
  ];

  return (
    <AppBar position="static" sx={{ backgroundColor: "#1C2541" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          UFDR Copilot
        </Typography>
        <Box sx={{ display: "flex", gap: 2 }}>
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              <Button
                color="inherit"
                sx={{
                  textTransform: "none",
                  borderBottom: mounted && pathname === l.href ? "2px solid #5BC0BE" : "none",
                }}
              >
                {l.label}
              </Button>
            </Link>
          ))}
          <Button
            color="inherit"
            onClick={handleLogout}
            sx={{ textTransform: "none" }}
          >
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
