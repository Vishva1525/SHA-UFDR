"use client";
import { useState } from "react";
import {
  Box, Card, CardContent, Typography, Button, LinearProgress,
  List, ListItem, ListItemText, Divider
} from "@mui/material";
import { hashFile } from "@/utils/hash";

export default function IngestionPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [hash, setHash] = useState<string>("");
  const [progress, setProgress] = useState<number>(0);
  const [ingestions, setIngestions] = useState<Array<{
    id: string;
    name: string;
    size: string;
    hash: string;
    uploaded: string;
  }>>(() => {
    try {
      return JSON.parse(localStorage.getItem("ufdr_ingestions") || "[]");
    } catch { return []; }
  });

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.name.match(/\.(zip|json|xml)$/i)) {
      alert("Invalid file type. Please upload .zip, .json, or .xml UFDR report.");
      return;
    }
    if (file.size > 200 * 1024 * 1024) {
      alert("File too large (max 200MB).");
      return;
    }
    setSelectedFile(file);
    setProgress(10);
    const hashValue = await hashFile(file);
    setProgress(70);
    const meta = {
      id: `UFDR_${Date.now()}`,
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + " MB",
      hash: hashValue,
      uploaded: new Date().toLocaleString(),
    };
    const updated = [meta, ...ingestions];
    localStorage.setItem("ufdr_ingestions", JSON.stringify(updated));
    setHash(hashValue);
    setProgress(100);
    setIngestions(updated);
  }

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", mt: 3 }}>
      <Typography variant="h4" color="secondary" gutterBottom>
        UFDR Evidence Ingestion
      </Typography>
      <Typography variant="body2" sx={{ opacity: 0.8, mb: 2 }}>
        Upload UFDR extraction files (.zip, .json, .xml) for local verification and analysis.
      </Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Button variant="contained" component="label" color="secondary">
            Select UFDR File
            <input type="file" hidden onChange={handleFileSelect} />
          </Button>
          {progress > 0 && (
            <Box sx={{ mt: 2 }}>
              <LinearProgress variant="determinate" value={progress} />
              {selectedFile && (
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Processing {selectedFile.name}...
                </Typography>
              )}
            </Box>
          )}
          {hash && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle2">✅ File Verified</Typography>
              <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                SHA-256: {hash}
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>

      <Typography variant="h6" sx={{ mb: 1 }}>Ingestion History</Typography>
      <Card>
        <CardContent>
          {ingestions.length === 0 ? (
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              No UFDR files ingested yet.
            </Typography>
          ) : (
            <List dense>
              {ingestions.map((f) => (
                <Box key={f.id}>
                  <ListItem>
                    <ListItemText
                      primary={f.name}
                      secondary={`Size: ${f.size} | Uploaded: ${f.uploaded} | Hash: ${f.hash.slice(0,12)}...`}
                    />
                  </ListItem>
                  <Divider />
                </Box>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}