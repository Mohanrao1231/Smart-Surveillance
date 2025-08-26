const express = require("express");
const cors = require("cors");
const multer = require("multer");
const axios = require("axios");
const FormData = require("form-data");
const path = require("path");

const app = express();
app.use(cors());
const upload = multer();

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// Forward images to Python model API
app.post("/analyze", upload.single("image"), async (req, res) => {
  try {
    const form = new FormData();
    form.append("image", req.file.buffer, { filename: "frame.jpg" });

    const response = await axios.post("http://127.0.0.1:5000/analyze", form, {
      headers: form.getHeaders(),
    });

    res.json(response.data);
  } catch (error) {
    console.error("Detection error:", error.message);
    res.status(500).json({ error: "Detection failed" });
  }
});

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`✅ Dashboard running at http://localhost:${PORT}`)
);
