export const LotModel = {
  insert: async (pool, { trade_id, symbol, remaining_qty, avg_price }) => {
    await pool.query(
      `INSERT INTO lots (trade_id, symbol, remaining_qty, avg_price, created_at)
       VALUES ($1, $2, $3, $4, NOW())`,
      [trade_id, symbol, remaining_qty, avg_price]
    );
  },

  fetchOpenLots: async (pool, symbol) => {
    const res = await pool.query(
      `SELECT * FROM lots WHERE symbol=$1 AND remaining_qty > 0 ORDER BY created_at ASC`,
      [symbol]
    );
    return res.rows;
  },

  updateRemainingQty: async (pool, id, newQty) => {
    await pool.query(`UPDATE lots SET remaining_qty=$1 WHERE id=$2`, [newQty, id]);
  },
};
