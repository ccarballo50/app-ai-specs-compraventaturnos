import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware básico para JSON
app.use(express.json());

// Ruta /health según api-spec.yml
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
