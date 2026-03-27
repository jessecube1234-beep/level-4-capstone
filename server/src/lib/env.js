// dotenv makes .env variables available on process.env.
import dotenv from "dotenv";

dotenv.config();

// Centralized config object with sensible local defaults.
export const env = {
  // HTTP port for Express server.
  port: Number(process.env.PORT || 3000),
  // Allowed frontend origin for CORS.
  corsOrigin: process.env.CORS_ORIGIN || "http://localhost:5173",
  // Secret used to sign and verify JWTs.
  jwtSecret: process.env.JWT_SECRET || "dev-only-secret"
};
