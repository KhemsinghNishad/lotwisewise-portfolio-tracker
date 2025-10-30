import { TradeService } from "../services/trade.service.js";
import { pool } from "../config/db.js";

export const addTrade = async (req, res) => {
  try {
    const { symbol, qty, price, timestamp } = req.body;
    const trade = await TradeService.addTrade({ symbol, qty, price, timestamp });
    res.status(201).json({ success: true, trade });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getPositions = async (req, res) => {
  const result = await pool.query(`SELECT symbol, SUM(remaining_qty) as total_qty, AVG(avg_price) as avg_price FROM lots GROUP BY symbol`);
  res.json(result.rows);
};

export const getPnL = async (req, res) => {
  const result = await pool.query(`SELECT * FROM realized_pnl`);
  res.json(result.rows);
};
