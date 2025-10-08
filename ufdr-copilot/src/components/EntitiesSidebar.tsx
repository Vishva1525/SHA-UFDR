"use client";
import { useEffect, useState } from "react";
import { Box, Typography, Divider, Chip } from "@mui/material";
import { detectEntities, colorForRisk } from "@/utils/entities";

export default function EntitiesSidebar() {
  const [entities, setEntities] = useState<Record<string, Array<{
    type: string;
    value: string;
    risk: "high" | "medium" | "low";
    count: number;
  }>>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem("ufdr_query_results");
      if (!raw) return;
      const results = JSON.parse(raw);
      const all: Record<string, Array<{
        type: string;
        value: string;
        risk: "high" | "medium" | "low";
        count: number;
      }>> = {};
      results.forEach((r: { text?: string }) => {
        const ents = detectEntities(r.text || "");
        ents.forEach((e) => {
          if (!all[e.type]) all[e.type] = [];
          const existing = all[e.type].find((x) => x.value === e.value);
          if (existing) existing.count++;
          else all[e.type].push({ ...e, count: 1 });
        });
      });
      setEntities(all);
    } catch (e) {
      console.error("Entity summary error:", e);
    }
  }, []);

  return (
    <Box
      sx={{
        width: 320,
        bgcolor: "#101826",
        color: "#fff",
        p: 2,
        borderLeft: "1px solid rgba(255,255,255,0.1)",
        height: "calc(100dvh - 64px)",
        overflowY: "auto",
        position: "fixed",
        right: 0,
        top: 64,
      }}
    >
      <Typography variant="h6" sx={{ mb: 1 }}>Entities Intelligence</Typography>
      <Divider sx={{ mb: 2, borderColor: "rgba(255,255,255,0.2)" }} />
      {Object.keys(entities).length === 0 && (
        <Typography variant="body2" sx={{ opacity: 0.7 }}>
          No entities found in the last query.
        </Typography>
      )}
      {Object.entries(entities).map(([type, list]) => (
        <Box key={type} sx={{ mb: 2 }}>
          <Typography variant="subtitle1" sx={{ color: "#5BC0BE", mb: 1 }}>
            {type} ({list.length})
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
            {list
              .sort((a, b) => b.count - a.count)
              .map((e) => (
                <Chip
                  key={e.value}
                  label={`${e.value} (${e.count})`}
                  size="small"
                  sx={{
                    bgcolor: colorForRisk(e.risk),
                    color: "#000",
                    fontWeight: 600,
                  }}
                />
              ))}
          </Box>
        </Box>
      ))}
    </Box>
  );
}
