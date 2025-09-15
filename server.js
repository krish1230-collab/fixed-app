const express = require("express");
const { exec } = require("child_process");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Endpoint to start Road-Guru Python app
app.post("/start-roadguru", (req, res) => {
  console.log("Launching Road-Guru...");

  // Run your Python script
  exec("python road_guru.py", (error, stdout, stderr) => {
    if (error) {
      console.error(`❌ Error: ${error.message}`);
      return res.status(500).send("Failed to start Road-Guru.");
    }
    if (stderr) {
      console.error(`⚠️ Stderr: ${stderr}`);
    }
    console.log(`✅ Road-Guru started: ${stdout}`);
  });

  res.send("Road-Guru launched!");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
