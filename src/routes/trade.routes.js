import express from "express";
import { addTrade, getPositions, getPnL } from "../controllers/trade.controller.js";

const router = express.Router();

router.post("/trades", addTrade);
router.get("/positions", getPositions);
router.get("/pnl", getPnL);

export default router;
