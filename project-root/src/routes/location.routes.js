import express from "express";
import {
  getStates,
  getDistricts,
  getVillages,
} from "../controllers/location.controller.js";

import { checkApiKey } from "../middlewares/auth.middleware.js";

const router = express.Router();

// 🔐 Protected routes
router.get("/states", checkApiKey, getStates);
router.get("/districts/:stateId", checkApiKey, getDistricts);
router.get("/villages/:districtId", checkApiKey, getVillages);

export default router;