import { prisma } from "../lib/prisma.js";

function normalizeTagName(name) {
  return String(name || "").trim();
}

export async function getTags(req, res) {
  const tags = await prisma.tag.findMany({
    where: { userId: req.user.id },
    orderBy: { name: "asc" }
  });

  return res.json(tags);
}

export async function createTag(req, res) {
  const name = normalizeTagName(req.body.name);

  if (!name) {
    return res.status(400).json({ message: "Tag name is required" });
  }

  try {
    const tag = await prisma.tag.create({
      data: {
        name,
        userId: req.user.id
      }
    });

    return res.status(201).json(tag);
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({ message: "Tag already exists" });
    }

    throw error;
  }
}

export async function deleteTag(req, res) {
  const tagId = Number(req.params.id);

  if (!Number.isInteger(tagId)) {
    return res.status(400).json({ message: "Invalid tag id" });
  }

  const existingTag = await prisma.tag.findFirst({
    where: { id: tagId, userId: req.user.id }
  });

  if (!existingTag) {
    return res.status(404).json({ message: "Tag not found" });
  }

  await prisma.tag.delete({ where: { id: tagId } });

  return res.status(204).send();
}
