"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
const ForceGraph2D = dynamic(() => import("react-force-graph").then(mod => mod.ForceGraph2D), { ssr: false });

export default function EntitiesGraph() {
  const [graphData, setGraphData] = useState<{
    nodes: Array<{ id: string; group: number }>;
    links: Array<{ source: string; target: string; label: string }>;
  }>({ nodes: [], links: [] });

  useEffect(() => {
    try {
      const raw = localStorage.getItem("ufdr_query_results");
      if (!raw) return;
      const results = JSON.parse(raw);
      const nodes: Record<string, { id: string; group: number }> = {};
      const links: Array<{ source: string; target: string; label: string }> = [];
      results.forEach((r: { sender: string; receiver: string; app: string }) => {
        const s = r.sender;
        const rcv = r.receiver;
        if (!nodes[s]) nodes[s] = { id: s, group: 1 };
        if (!nodes[rcv]) nodes[rcv] = { id: rcv, group: 2 };
        links.push({ source: s, target: rcv, label: r.app });
      });
      setGraphData({ nodes: Object.values(nodes), links });
    } catch (e) {
      console.error("Graph load error:", e);
    }
  }, []);

  return (
    <Box sx={{ bgcolor: "#0B132B", height: "calc(100dvh - 64px)", p: 1 }}>
      <Typography variant="h6" color="secondary" sx={{ mb: 1 }}>
        Communication Graph
      </Typography>
      <ForceGraph2D
        graphData={graphData}
        nodeAutoColorBy="group"
        linkDirectionalArrowLength={4}
        linkColor={() => "#5BC0BE"}
        backgroundColor="#0B132B"
        nodeLabel={(n: { id?: string | number })=>String(n.id || "")}
      />
    </Box>
  );
}
