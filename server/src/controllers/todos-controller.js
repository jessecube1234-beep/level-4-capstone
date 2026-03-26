import { prisma } from "../lib/prisma.js";

function normalizeTitle(title) {
  return String(title || "").trim();
}

export async function getTodos(req, res) {
  const todos = await prisma.todo.findMany({
    where: { userId: req.user.id },
    include: {
      tag: {
        select: { id: true, name: true }
      }
    },
    orderBy: { createdAt: "desc" }
  });

  return res.json(todos);
}

export async function createTodo(req, res) {
  const title = normalizeTitle(req.body.title);
  const tagId = req.body.tagId ? Number(req.body.tagId) : null;

  if (!title) {
    return res.status(400).json({ message: "Todo title is required" });
  }

  if (tagId) {
    const tag = await prisma.tag.findFirst({
      where: { id: tagId, userId: req.user.id }
    });

    if (!tag) {
      return res.status(400).json({ message: "Tag does not exist" });
    }
  }

  const todo = await prisma.todo.create({
    data: {
      title,
      userId: req.user.id,
      tagId
    },
    include: {
      tag: {
        select: { id: true, name: true }
      }
    }
  });

  return res.status(201).json(todo);
}

export async function updateTodo(req, res) {
  const todoId = Number(req.params.id);

  if (!Number.isInteger(todoId)) {
    return res.status(400).json({ message: "Invalid todo id" });
  }

  const existingTodo = await prisma.todo.findFirst({
    where: { id: todoId, userId: req.user.id }
  });

  if (!existingTodo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  const data = {};

  if (typeof req.body.title === "string") {
    const title = normalizeTitle(req.body.title);

    if (!title) {
      return res.status(400).json({ message: "Todo title cannot be empty" });
    }

    data.title = title;
  }

  if (typeof req.body.completed === "boolean") {
    data.completed = req.body.completed;
  }

  if (Object.prototype.hasOwnProperty.call(req.body, "tagId")) {
    if (req.body.tagId === null) {
      data.tagId = null;
    } else {
      const tagId = Number(req.body.tagId);

      if (!Number.isInteger(tagId)) {
        return res.status(400).json({ message: "Invalid tag id" });
      }

      const tag = await prisma.tag.findFirst({ where: { id: tagId, userId: req.user.id } });

      if (!tag) {
        return res.status(400).json({ message: "Tag does not exist" });
      }

      data.tagId = tagId;
    }
  }

  if (Object.keys(data).length === 0) {
    return res.status(400).json({ message: "No valid fields to update" });
  }

  const updatedTodo = await prisma.todo.update({
    where: { id: todoId },
    data,
    include: {
      tag: {
        select: { id: true, name: true }
      }
    }
  });

  return res.json(updatedTodo);
}

export async function deleteTodo(req, res) {
  const todoId = Number(req.params.id);

  if (!Number.isInteger(todoId)) {
    return res.status(400).json({ message: "Invalid todo id" });
  }

  const existingTodo = await prisma.todo.findFirst({
    where: { id: todoId, userId: req.user.id }
  });

  if (!existingTodo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  await prisma.todo.delete({ where: { id: todoId } });
  return res.status(204).send();
}
