const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

// Proxy a Rasa
app.post("/rasa", async (req, res) => {
  try {
    const rasaResponse = await axios.post(
      "http://localhost:5005/webhooks/rest/webhook",
      req.body
    );
    res.json(rasaResponse.data);
  } catch (error) {
    console.error("Error al conectar con Rasa:", error.message);
    res.status(500).json({ error: "No pude conectar con el bot" });
  }
});

// Proxy a TTS
app.post("/tts", async (req, res) => {
  try {
    const ttsResponse = await axios.post(
      "http://localhost:5001/tts",
      req.body,
      { responseType: "blob" }
    );
    res.contentType("audio/wav");
    res.send(ttsResponse.data);
  } catch (error) {
    console.error("Error al conectar con TTS:", error.message);
    res.status(500).json({ error: "Hubo un problema generando el audio" });
  }
});

const PORT = 3005;
app.listen(PORT, () => {
  console.log(`Proxy corriendo en http://localhost:${PORT}`);
});