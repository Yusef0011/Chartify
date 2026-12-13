import { Router } from "express";
import {
  validateChartRequest,
  generateChartRequest,
  processChartDataRequest,
  generateChartFromDataRequest,
} from "../controller/chart.controller";

const router = Router();

router.post("/validate", validateChartRequest);
router.post("/generate", generateChartRequest);
router.post("/process-data", processChartDataRequest);
router.post("/from-data", generateChartFromDataRequest);

export default router;