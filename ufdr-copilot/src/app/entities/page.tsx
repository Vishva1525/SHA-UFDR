"use client";
import { useState } from "react";
import { Box, ButtonGroup, Button } from "@mui/material";
import EntitiesSidebar from "@/components/EntitiesSidebar";
import EntitiesGraph from "@/components/EntitiesGraph";

export default function EntitiesPage() {
  const [mode, setMode] = useState<"list" | "graph">("list");

  return (
    <Box sx={{ display: "flex" }}>
      <Box sx={{ flexGrow: 1, p: 2 }}>
        <ButtonGroup sx={{ mb: 2 }}>
          <Button
            variant={mode === "list" ? "contained" : "outlined"}
            onClick={() => setMode("list")}
          >
            List View
          </Button>
          <Button
            variant={mode === "graph" ? "contained" : "outlined"}
            onClick={() => setMode("graph")}
          >
            Graph View
          </Button>
        </ButtonGroup>

        {mode === "graph" ? (
          <EntitiesGraph />
        ) : (
          <Box sx={{ p: 2, color: "#E0E0E0" }}>
            <p>
              Entity Intelligence View: Switch to &quot;Graph View&quot; to see communication patterns.
            </p>
          </Box>
        )}
      </Box>
      <EntitiesSidebar />
    </Box>
  );
}