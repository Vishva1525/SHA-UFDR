"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Box, Card, CardContent, Typography, TextField, Button, MenuItem } from "@mui/material";
import { createToken, saveSession } from "@/utils/auth";

export default function LoginPage() {
  const [role, setRole] = useState("IO");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  async function handleLogin() {
    if (!username || !password) { alert("Please fill credentials"); return; }
    // Mock validation for now
    const payload = { user: username, role, issued: Date.now() };
    const token = await createToken(payload);
    saveSession(token);
    router.push("/dashboard");
  }

  return (
    <Box sx={{
      display: "flex", justifyContent: "center", alignItems: "center",
      height: "100vh", bgcolor: "#0B132B", color: "#E0E0E0"
    }}>
      <Card sx={{ width: 400, bgcolor: "#101826" }}>
        <CardContent>
          <Typography variant="h5" color="secondary" gutterBottom>
            UFDR Copilot Secure Login
          </Typography>
          <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>
            Authorized Personnel Only
          </Typography>
          <TextField
            fullWidth label="Username" variant="outlined" value={username}
            onChange={e => setUsername(e.target.value)} sx={{ mb: 2 }}
          />
          <TextField
            fullWidth type="password" label="Password" variant="outlined"
            value={password} onChange={e => setPassword(e.target.value)} sx={{ mb: 2 }}
          />
          <TextField
            select fullWidth label="Role" value={role} onChange={e => setRole(e.target.value)}
            sx={{ mb: 3 }}
          >
            <MenuItem value="Admin">Admin</MenuItem>
            <MenuItem value="IO">Investigating Officer</MenuItem>
            <MenuItem value="Analyst">Analyst</MenuItem>
          </TextField>
          <Button fullWidth variant="contained" color="secondary" onClick={handleLogin}>
            Login Securely
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}