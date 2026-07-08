const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");
const swaggerUi = require("swagger-ui-express");

const env = require("./config/env");
const swaggerSpec = require("./config/swagger");
const { globalLimiter } = require("./middlewares/rateLimiter.middleware");
const { notFound, globalErrorHandler } = require("./middlewares/error.middleware");
const routes = require("./routes");

const app = express();

// --- Security & infra middleware ---
app.use(helmet({ crossOriginResourcePolicy: false })); // allow images to be loaded cross-origin by the frontend
app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(morgan(env.nodeEnv === "development" ? "dev" : "combined"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(globalLimiter);

// Serve uploaded images statically; only the relative path is ever stored in the DB.
app.use(`/${env.uploadPath}`, express.static(path.join(process.cwd(), env.uploadPath)));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Dental Clinic CRM Backend is running",
    version: "1.0.0",
    environment: env.nodeEnv,
    documentation: "View API documentation at /api-docs",
    endpoints: {
      docs: "/api-docs",
      health: "/health",
      api: "/api"
    }
  });
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, { swaggerOptions: { url: "/swagger.json" } }));
app.get("/swagger.json", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(swaggerSpec);
});

app.get("/health", (req, res) => res.json({ success: true, message: "API is healthy", data: {} }));

// Cache public endpoints for 5 minutes to reduce database load and API calls
app.use("/api/treatments/active", (req, res, next) => {
  res.set("Cache-Control", "public, max-age=300");
  next();
});
app.use("/api/doctors/active", (req, res, next) => {
  res.set("Cache-Control", "public, max-age=300");
  next();
});
app.use("/api/gallery/public", (req, res, next) => {
  res.set("Cache-Control", "public, max-age=300");
  next();
});
app.use("/api/testimonials/public", (req, res, next) => {
  res.set("Cache-Control", "public, max-age=300");
  next();
});
app.use("/api/blogs/published", (req, res, next) => {
  res.set("Cache-Control", "public, max-age=300");
  next();
});

// --- API routes ---
app.use("/api", routes);

// --- 404 + centralized error handling (must be last) ---
app.use(notFound);
app.use(globalErrorHandler);

module.exports = app;
