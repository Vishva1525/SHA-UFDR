"use client";
import { useState, useEffect } from "react";
import { Box, Card, CardContent, Typography, Button, Checkbox, FormControlLabel, Divider } from "@mui/material";
import { createReport } from "@/utils/report";

export default function ReportsPage() {
  const [data, setData] = useState<Array<{
    id: number;
    sender?: string;
    receiver?: string;
    app?: string;
    timestamp?: string;
    text?: string;
  }>>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [includeWorm, setIncludeWorm] = useState(true);
  const [history, setHistory] = useState<Array<{
    id: string;
    when: string;
    rows: number;
    seal?: string | null;
  }>>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("ufdr_query_results");
      setData(raw ? JSON.parse(raw) : []);
      setHistory(JSON.parse(localStorage.getItem("ufdr_reports") || "[]"));
    } catch { }
  }, []);

  function toggle(id: string) {
    setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  }

  function generate() {
    const picked = data.filter(d => selected.includes(String(d.id)));
    if (!picked.length) { alert("Select records first"); return; }
    const { pdf, seal } = createReport({ title: "UFDR Forensic Report", records: picked, includeWorm });
    pdf.save(`UFDR_Report_${Date.now()}.pdf`);
    const newEntry = { id: `rep_${Date.now()}`, when: new Date().toLocaleString(), rows: picked.length, seal };
    const updated = [newEntry, ...history];
    localStorage.setItem("ufdr_reports", JSON.stringify(updated));
    setHistory(updated);
  }

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" color="secondary" gutterBottom>Reports Dashboard</Typography>
      <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
        Select records from your latest search to generate a digitally sealed PDF.
      </Typography>
      <Card sx={{ mb: 3, bgcolor: "#101826", color: "#E0E0E0" }}>
        <CardContent>
          <FormControlLabel
            control={<Checkbox checked={includeWorm} onChange={e => setIncludeWorm(e.target.checked)} />}
            label="Seal as WORM (immutable)" />
          <Button variant="contained" color="secondary" onClick={generate}>Generate Report</Button>
          <Divider sx={{ my: 2 }} />
          {data.length === 0 ? <Typography>No data available from search.</Typography> :
            data.map(d => (
              <Box key={d.id} sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                <Checkbox checked={selected.includes(String(d.id))} onChange={() => toggle(String(d.id))} />
                <Typography sx={{ flex: 1 }}>{d.text}</Typography>
              </Box>
            ))}
        </CardContent>
      </Card>

      <Typography variant="h6" sx={{ mb: 1 }}>Report History</Typography>
      <Card sx={{ bgcolor: "#101826", color: "#E0E0E0" }}>
        <CardContent>
          {history.length === 0 ? <Typography variant="body2" sx={{ opacity: 0.7 }}>No reports yet.</Typography> :
            history.map(h => (
              <Box key={h.id} sx={{ mb: 1 }}>
                <Typography variant="subtitle2">📄 Report {h.id}</Typography>
                <Typography variant="caption">Created: {h.when}</Typography><br />
                <Typography variant="caption">Rows: {h.rows}</Typography><br />
                {h.seal && <Typography variant="caption">Seal: WORM-{h.seal.toUpperCase()}</Typography>}
              </Box>
            ))}
        </CardContent>
      </Card>
    </Box>
  );
}