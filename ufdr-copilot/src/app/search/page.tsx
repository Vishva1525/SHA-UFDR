"use client";
import { useState } from "react";
import {
  Box, Typography, TextField, Button, Card, CardContent, Chip
} from "@mui/material";
import { DataGrid, GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { detectEntities, colorForRisk } from "@/utils/entities";

const mockResults = [
  {
    id: 1,
    sender: "+971501234567",
    receiver: "+919876543210",
    app: "WhatsApp",
    timestamp: "2025-10-09T11:24Z",
    text: "Payment to bitcoin wallet 1A1zP1... for foreign deal.",
  },
  {
    id: 2,
    sender: "+919000100100",
    receiver: "user@protonmail.com",
    app: "Signal",
    timestamp: "2025-10-09T12:00Z",
    text: "Shared encryption keys via ProtonMail.",
  },
];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Array<{
    id: number;
    sender: string;
    receiver: string;
    app: string;
    timestamp: string;
    text: string;
    entities?: Array<{ type: string; value: string; risk: "high" | "medium" | "low" }>;
  }>>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    await new Promise(res => setTimeout(res, 600)); // simulate backend delay
    const enriched = mockResults.map(r => ({
      ...r,
      entities: detectEntities(r.text),
    }));
    setResults(enriched);
    setLoading(false);
    localStorage.setItem("ufdr_last_query", query);
    localStorage.setItem("ufdr_query_results", JSON.stringify(enriched));
  };

  const columns: GridColDef[] = [
    { field: "sender", headerName: "Sender", flex: 1, minWidth: 150 },
    { field: "receiver", headerName: "Receiver", flex: 1, minWidth: 150 },
    { field: "app", headerName: "App", width: 120 },
    { field: "timestamp", headerName: "Timestamp", width: 200 },
    {
      field: "text",
      headerName: "Message / Record",
      flex: 2,
      minWidth: 300,
      renderCell: (params: GridRenderCellParams) => {
        const ents = detectEntities(params.value || "");
        let text = params.value;
        ents.forEach(e => {
          text = text.replace(
            e.value,
            `%${e.type}:${e.value}%`
          );
        });
        const parts = text.split("%");
        return (
          <span>
            {parts.map((p: string, i: number) => {
              if (p.includes(":")) {
                const [type, value] = p.split(":");
                const risk = ents.find(e => e.value === value)?.risk || "low";
                return (
                  <Chip
                    key={i}
                    label={`${type}: ${value}`}
                    size="small"
                    sx={{
                      bgcolor: colorForRisk(risk),
                      color: "#000",
                      fontWeight: 600,
                      mx: 0.3,
                    }}
                  />
                );
              }
              return <span key={i}>{p}</span>;
            })}
          </span>
        );
      },
    },
  ];

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" color="secondary" gutterBottom>
        Natural Query Search
      </Typography>
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Type your query... e.g. show chats with foreign numbers"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") handleSearch(); }}
            sx={{
              mb: 2,
              "& .MuiOutlinedInput-root": { color: "#fff" },
              "& .MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.2)" },
            }}
          />
          <Button
            variant="contained"
            color="secondary"
            onClick={handleSearch}
            disabled={loading}
          >
            {loading ? "Analyzing..." : "Search"}
          </Button>
        </CardContent>
      </Card>

      {results.length > 0 && (
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 1 }}>
              Results ({results.length})
            </Typography>
            <div style={{ height: 400, width: "100%" }}>
              <DataGrid
                rows={results}
                columns={columns}
                initialState={{
                  pagination: {
                    paginationModel: { pageSize: 5 },
                  },
                }}
                disableRowSelectionOnClick
                sx={{
                  bgcolor: "#101826",
                  color: "#E0E0E0",
                  "& .MuiDataGrid-columnHeaders": { bgcolor: "#1C2541" },
                }}
              />
            </div>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}