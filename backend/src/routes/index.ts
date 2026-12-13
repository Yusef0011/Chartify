import { Router } from "express";
import projectRoutes from "./project.routes";
import chartRoutes from "./chart.routes";

const router = Router();

router.use("/projects", projectRoutes);
router.use("/charts", chartRoutes);

export default router;