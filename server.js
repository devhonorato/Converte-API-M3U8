// server.js
import express from "express";
import videoRoutes from "./routes/video.js";

const app = express();
app.use(express.json());

app.use("/video", videoRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Backend rodando em http://localhost:${PORT}`);
});
