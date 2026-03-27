// serverless-http adapts Express to Lambda handler format.
import serverless from "serverless-http";
import { createApp } from "./app.js";

// Export Lambda entrypoint used by serverless deploy targets.
export const handler = serverless(createApp());
