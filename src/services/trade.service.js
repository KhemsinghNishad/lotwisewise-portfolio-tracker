import { pool } from "../config/db.js";
import { producer } from "../config/kafka.js";
import { TradeModel } from "../models/trade.model.js";

export const TradeService = {
  async addTrade({ symbol, qty, price, timestamp }) {
    const trade = await TradeModel.create(pool, { symbol, qty, price, timestamp });

    await producer.connect();
    await producer.send({
      topic: "trades-topic",
      messages: [{ value: JSON.stringify(trade) }],
    });
    await producer.disconnect();

    return trade;
  },
};
