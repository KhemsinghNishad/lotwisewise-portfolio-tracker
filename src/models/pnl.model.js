export const PnlModel = {
  addOrUpdate: async (pool, { symbol, profit }) => {
    await pool.query(
      `INSERT INTO realized_pnl (symbol, realized_profit, updated_at)
       VALUES ($1, $2, NOW())
       ON CONFLICT (symbol)
       DO UPDATE SET realized_profit = realized_pnl.realized_profit + EXCLUDED.realized_profit, updated_at=NOW()`,
      [symbol, profit]
    );
  },
};
