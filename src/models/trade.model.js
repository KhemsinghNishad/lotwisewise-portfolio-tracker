export const TradeModel = {
  create: async (pool, { symbol, qty, price, timestamp }) => {
    const result = await pool.query(
      `INSERT INTO trades (symbol, qty, price, timestamp)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [symbol, qty, price, timestamp]
    );
    return result.rows[0];
  },
};
