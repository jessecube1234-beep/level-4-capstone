import { Router } from "express";
import {
  createTodo,
  deleteTodo,
  getTodos,
  updateTodo
} from "../controllers/todos-controller.js";
import { requireAuth } from "../middleware/require-auth.js";

const todosRouter = Router();

todosRouter.use(requireAuth);
todosRouter.get("/", getTodos);
todosRouter.post("/", createTodo);
todosRouter.patch("/:id", updateTodo);
todosRouter.delete("/:id", deleteTodo);

export { todosRouter };
