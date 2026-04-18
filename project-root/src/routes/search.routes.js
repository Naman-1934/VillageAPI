import express from "express";
import { searchLocation } from "../controllers/search.controller.js";

const router = express.Router();

// Search API
router.get("/search", searchLocation);

export default router;