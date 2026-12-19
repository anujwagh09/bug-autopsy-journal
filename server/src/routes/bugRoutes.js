import { asyncHandler } from "../middleware/asyncHandler.js";
import { Router } from "express";
import {
  createBug,
  deleteBug,
  getBug,
  getBugStats,
  listBugs,
  updateBug,
} from "../controllers/bugController.js";

const router = Router();

router.get("/stats", asyncHandler(getBugStats));

router.get("/", asyncHandler(listBugs));

router.post("/", asyncHandler(createBug));

router.get("/:id", asyncHandler(getBug));

router.patch("/:id", asyncHandler(updateBug));

router.delete("/:id", asyncHandler(deleteBug));

export default router;
