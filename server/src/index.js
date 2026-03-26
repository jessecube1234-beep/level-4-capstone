import dotenv from "dotenv";
import { createApp } from "./app.js";
import { env } from "./lib/env.js";

dotenv.config();

const app = createApp();

app.listen(env.port, () => {
  console.info(`Server listening on port ${env.port}`);
});
