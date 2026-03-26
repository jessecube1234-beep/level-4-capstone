import express from "express";
import cors from "cors";
import { env } from "./lib/env.js";
import { authRouter } from "./routes/auth-routes.js";
import { todosRouter } from "./routes/todos-routes.js";
import { tagsRouter } from "./routes/tags-routes.js";

export function createApp() {
  const app = express();

  app.use(cors({ origin: env.corsOrigin }));
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use("/auth", authRouter);
  app.use("/todos", todosRouter);
  app.use("/tags", tagsRouter);

  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  });

  return app;
}
