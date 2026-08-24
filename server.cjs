/* Express backend sidecar for Packet Tracer integration */
const express = require("express");
const { exec, spawn } = require("child_process");
const path = require("path");
const fs = require("fs");
const cors = require("cors");

const PORT = process.env.PORT || 3001;

// Known paths for Cisco Packet Tracer across Windows & Linux
const PT_CANDIDATE_PATHS = [
  process.env.PT_BIN,
  // Windows Paths
  "C:\\Program Files\\Cisco Packet Tracer 9.0.1\\bin\\PacketTracer.exe",
  "C:\\Program Files\\Cisco Packet Tracer 8.2.2\\bin\\PacketTracer.exe",
  "C:\\Program Files\\Cisco Packet Tracer 8.2.1\\bin\\PacketTracer.exe",
  "C:\\Program Files\\Cisco Packet Tracer 8.2.0\\bin\\PacketTracer.exe",
  "C:\\Program Files (x86)\\Cisco Packet Tracer 8.2.0\\bin\\PacketTracer.exe",
  "C:\\Program Files\\Cisco Packet Tracer 8.1.1\\bin\\PacketTracer.exe",
  // Linux Paths
  "/opt/pt/bin/PacketTracer",
  "/usr/local/bin/PacketTracer",
  "/usr/bin/packettracer",
  "/usr/local/bin/packettracer"
].filter(Boolean);

function findPacketTracer() {
  for (const p of PT_CANDIDATE_PATHS) {
    if (fs.existsSync(p)) {
      return p;
    }
  }
  return null;
}

const app = express();
app.use(cors());
app.use(express.json());

// Launch Packet Tracer with a specific lab file
app.post("/api/launch-pt", (req, res) => {
  const { labFile } = req.body;
  const ptPath = findPacketTracer();

  if (!ptPath) {
    return res.status(404).json({
      success: false,
      message: "Cisco Packet Tracer executable not found. Set PT_BIN environment variable if installed in custom path.",
      searched: PT_CANDIDATE_PATHS
    });
  }

  const target = labFile && fs.existsSync(labFile) ? labFile : null;
  const cmd = target ? `"${ptPath}" "${target}"` : `"${ptPath}"`;

  console.log(`[PT] Launching: ${cmd}`);

  exec(cmd, (err) => {
    if (err) console.error("[PT] Launch error:", err.message);
  });

  res.json({
    success: true,
    message: target
      ? `Opened ${path.basename(target)} in Cisco Packet Tracer`
      : "Cisco Packet Tracer launched (blank canvas)",
    executable: ptPath
  });
});

// Health check
app.get("/api/health", (_req, res) => {
  const ptPath = findPacketTracer();
  res.json({
    status: "ok",
    platform: process.platform,
    ptInstalled: !!ptPath,
    ptPath: ptPath || null
  });
});

app.listen(PORT, () => {
  const pt = findPacketTracer();
  console.log(`[CCNA Studio] Backend running on http://localhost:${PORT}`);
  console.log(`[CCNA Studio] Platform: ${process.platform}`);
  console.log(`[CCNA Studio] Packet Tracer: ${pt ? "✓ Found at " + pt : "✗ Not found (will fallback gracefully)"}`);
});
