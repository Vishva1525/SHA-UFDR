"use client";
import Link from "next/link";
import { Box, Card, CardContent, Typography, Button } from "@mui/material";

const sections = [
  { title: "Search Intelligence", path: "/search", desc: "Run natural language queries on forensic data and get actionable results." },
  { title: "Entity Graph", path: "/entities", desc: "Visualize connections between users, devices, and entities." },
  { title: "Case Workspace", path: "/workspace", desc: "Collaborate with UFDR Copilot to organize and analyze findings." },
  { title: "Reports", path: "/reports", desc: "Generate sealed, WORM-compliant forensic reports." },
];

export default function DashboardPage() {
  return (
    <Box sx={{ p: 4, minHeight: "100vh", bgcolor: "#0B132B", color: "#fff" }}>
      <Typography variant="h4" color="secondary" gutterBottom>
        UFDR Copilot – Officer Dashboard
      </Typography>
      <Typography variant="body2" sx={{ mb: 3, opacity: 0.8 }}>
        Access all intelligence tools in one secure interface. All data stays local unless explicitly exported.
      </Typography>
      <Box sx={{ 
        display: "grid", 
        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
        gap: 3 
      }}>
        {sections.map((s) => (
          <Card
            key={s.path}
            sx={{
              bgcolor: "#101826",
              color: "#E0E0E0",
              p: 2,
              height: 200,
              borderRadius: 2,
              transition: "all 0.2s ease",
              "&:hover": { transform: "scale(1.03)", boxShadow: "0 0 20px rgba(91,192,190,0.3)" }
            }}
          >
            <CardContent sx={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
              <Box>
                <Typography variant="h6" sx={{ mb: 1, color: "#5BC0BE" }}>{s.title}</Typography>
                <Typography variant="body2" sx={{ opacity: 0.7 }}>{s.desc}</Typography>
              </Box>
              <Link href={s.path}>
                <Button variant="contained" color="secondary" sx={{ mt: 1, width: "100%" }}>
                  Open
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}