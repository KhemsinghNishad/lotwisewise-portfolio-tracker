import { consumer } from "../config/kafka.js";
import { pool } from "../config/db.js";
import { LotModel } from "../models/lot.model.js";
import { PnlModel } from "../models/pnl.model.js";
import { applyFIFO } from "../utils/fifo.js";

await consumer.connect();
await consumer.subscribe({ topic: "trades-topic" });

console.log("Kafka worker started...");

await consumer.run({
  eachMessage: async ({ message }) => {
    const trade = JSON.parse(message.value.toString());
    const { symbol, qty, price, id } = trade;

    if (qty > 0) {
      await LotModel.insert(pool, { trade_id: id, symbol, remaining_qty: qty, avg_price: price });
    } else {
      const openLots = await LotModel.fetchOpenLots(pool, symbol);
      const { updatedLots, realizedProfit } = applyFIFO(openLots, qty, price);

      for (const lot of updatedLots) {
        await LotModel.updateRemainingQty(pool, lot.id, lot.remaining_qty);
      }

      await PnlModel.addOrUpdate(pool, { symbol, profit: realizedProfit });
    }
  },
});
