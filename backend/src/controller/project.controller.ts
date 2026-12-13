
import { RequestHandler } from "express";
import { prisma } from "../lib/prisma";

export const getProjects: RequestHandler = async (_req, res, next) => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { updatedAt: "desc" },
    });

    res.json(projects);
  } catch (error) {
    next(error);
  }
};

export const createProject: RequestHandler = async (req, res, next) => {
  try {
    const { name, data } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof data !== "string"
    ) {
      res.status(400).json({ error: "Valid name and data are required." });
      return;
    }

    const project = await prisma.project.create({
      data: { name: name.trim(), data },
    });

    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
};

export const updateProject: RequestHandler = async (req, res, next) => {
  try {
    const { name, data } = req.body;
    const id = String(req.params.id);

    if (
      (name !== undefined && (typeof name !== "string" || !name.trim())) ||
      (data !== undefined && typeof data !== "string") ||
      (name === undefined && data === undefined)
    ) {
      res.status(400).json({ error: "Invalid update data." });
      return;
    }

    const project = await prisma.project.update({
      where: { id },
      data: {
        ...(name !== undefined ? { name: name.trim() } : {}),
        ...(data !== undefined ? { data } : {}),
      },
    });

    res.json(project);
  } catch (error) {
    next(error);
  }
};

export const deleteProject: RequestHandler = async (req, res, next) => {
  try {
    const id = String(req.params.id);

    await prisma.project.delete({
      where: { id },
    });

    res.json({ message: "Project deleted successfully." });
  } catch (error) {
    next(error);
  }
};
