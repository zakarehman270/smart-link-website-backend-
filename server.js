// server.js
const cors = require("cors");
const express = require("express");
const createError = require("http-errors");
const dotenv = require("dotenv");
const { connectToMongoose } = require("./config/db");
const AuthRoute = require("./Routes/Auth.routes");
const siteRoutes = require("./Routes/Site.routes");
const aiRoutes = require("./Routes/Ai.routes");
const path = require("path");


const app = express();

const envFile = process.env.NODE_ENV === "production" ? ".env.prod" : ".env";
dotenv.config({ path: envFile });

// Middleware
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Routes
app.use("/api/auth", AuthRoute);
app.use("/api/sites", siteRoutes);
app.use("/api/ai", aiRoutes);

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb", parameterLimit: 50000 }));
app.use("/coverImage", express.static(path.join(__dirname, "coverImage")));

// 404 handler
app.use((req, res, next) => {
  next(createError.NotFound());
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ success: false, message: err.message || "Internal Server Error" });
});

// Start server
(async () => {
  try {
    await connectToMongoose();
    const port = process.env.PORT || 3001;
    app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
})();
