"use client";
import { useState, useEffect } from "react";
import {
  Box, Card, CardContent, Typography, TextField, Button,
  Divider, List, ListItem, ListItemText
} from "@mui/material";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { loadNotes, saveNotes } from "@/utils/workspace";

export default function WorkspacePage() {
  const [notes, setNotes] = useState<Array<{
    id: number;
    text: string;
    created: string;
  }>>([]);
  const [input, setInput] = useState("");
  const [aiReply, setAiReply] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setNotes(loadNotes());
  }, []);

  const addNote = () => {
    if (!input.trim()) return;
    const newNote = {
      id: Date.now(),
      text: input.trim(),
      created: new Date().toLocaleString(),
    };
    const updated = [newNote, ...notes];
    setNotes(updated);
    saveNotes(updated);
    setInput("");
  };

  const clearNotes = () => {
    if (!confirm("Clear all notes?")) return;
    setNotes([]);
    saveNotes([]);
  };

  const askCopilot = async () => {
    if (!input.trim()) return;
    setLoading(true);
    // Simulate AI delay
    await new Promise((res) => setTimeout(res, 1200));
    // Example mock AI behavior
    const reply = `🧩 *UFDR Copilot Insight*\n\nFrom your note: "${input}" — I detected references to communication and crypto-related entities.\n\nSuggestion: cross-verify sender-receiver pairs in the Entities Graph and generate a focused report.`;
    setAiReply(reply);
    setLoading(false);
  };

  return (
    <Box sx={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:2, p:2 }}>
      {/* Left: Notes Section */}
      <Card sx={{ bgcolor:"#101826", color:"#E0E0E0", height:"calc(100dvh - 100px)", overflowY:"auto" }}>
        <CardContent>
          <Typography variant="h5" color="secondary" gutterBottom>Case Workspace</Typography>
          <Typography variant="body2" sx={{ mb:2, opacity:0.8 }}>
            Document your observations, findings, and next actions. These are stored securely in your local environment.
          </Typography>

          <Box sx={{ display:"flex", gap:1, mb:2 }}>
            <TextField
              fullWidth multiline minRows={2}
              placeholder="Write a note or thought about the case..."
              value={input}
              onChange={(e)=>setInput(e.target.value)}
              sx={{
                "& .MuiInputBase-root": { color:"#fff" },
                "& .MuiOutlinedInput-notchedOutline": { borderColor:"rgba(255,255,255,0.2)" }
              }}
            />
            <Button variant="contained" color="secondary" onClick={addNote}>Add</Button>
          </Box>

          <Button color="error" variant="text" onClick={clearNotes} sx={{ mb:2 }}>
            Clear All Notes
          </Button>

          <Divider sx={{ mb:2 }} />

          {notes.length === 0 ? (
            <Typography variant="body2" sx={{ opacity:0.7 }}>No notes yet. Start writing your findings.</Typography>
          ) : (
            <List dense>
              {notes.map((n) => (
                <ListItem key={n.id} sx={{ mb:1, bgcolor:"#1C2541", borderRadius:1 }}>
                  <ListItemText
                    primary={n.text}
                    secondary={n.created}
                    primaryTypographyProps={{ sx:{ color:"#fff" } }}
                    secondaryTypographyProps={{ sx:{ color:"#5BC0BE" } }}
                  />
                </ListItem>
              ))}
            </List>
          )}
        </CardContent>
      </Card>

      {/* Right: AI Copilot */}
      <Card sx={{ bgcolor:"#0B132B", color:"#E0E0E0", height:"calc(100dvh - 100px)" }}>
        <CardContent>
          <Typography variant="h5" color="secondary" gutterBottom>UFDR Copilot</Typography>
          <Typography variant="body2" sx={{ mb:2, opacity:0.8 }}>
            Get strategic insights from your notes or queries. This is a simulated assistant now but ready for model integration.
          </Typography>
          <Button
            fullWidth variant="contained" color="secondary"
            onClick={askCopilot} disabled={loading}
          >
            {loading ? "Analyzing..." : "Ask Copilot"}
          </Button>

          {aiReply && (
            <Box sx={{ mt:2, p:2, bgcolor:"#101826", borderRadius:1 }}>
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {aiReply}
              </ReactMarkdown>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}