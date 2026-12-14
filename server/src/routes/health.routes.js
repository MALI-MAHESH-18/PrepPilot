import { Router } from "express";

const router = Router();

/**
 * Health check endpoint used to verify that the Express server is running.
 */
router.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "PrepPilot API",
    timestamp: new Date().toISOString(),
  });
});

export default router;

