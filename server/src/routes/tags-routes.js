import { Router } from "express";
import { createTag, deleteTag, getTags } from "../controllers/tags-controller.js";
import { requireAuth } from "../middleware/require-auth.js";

const tagsRouter = Router();

tagsRouter.use(requireAuth);
tagsRouter.get("/", getTags);
tagsRouter.post("/", createTag);
tagsRouter.delete("/:id", deleteTag);

export { tagsRouter };
