const express = require("express");
const cors = require("cors");

const providersRoutes = require("./routes/providers.routes");
const enquiriesRoutes = require("./routes/enquiries.routes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

// ---- Global middleware ----
app.use(cors());          // allows the frontend (different origin/port) to call this API
app.use(express.json());  // parses incoming JSON request bodies into req.body

// ---- Simple request logger (handy while learning) ----
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
  next();
});

// ---- Health check ----
app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, status: "ok", uptime: process.uptime() });
});

// ---- Routes ----
app.use("/api/providers", providersRoutes);
app.use("/api/enquiries", enquiriesRoutes);

// ---- 404 + error handling (must be last) ----
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Karigar API running on http://localhost:${PORT}`);
});
