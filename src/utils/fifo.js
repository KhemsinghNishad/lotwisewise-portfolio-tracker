export function applyFIFO(lots, sellQty, sellPrice) {
  let remainingSell = Math.abs(sellQty);
  let realizedProfit = 0;

  for (const lot of lots) {
    if (remainingSell <= 0) break;

    const qtyToSell = Math.min(lot.remaining_qty, remainingSell);
    realizedProfit += qtyToSell * (sellPrice - lot.avg_price);
    lot.remaining_qty -= qtyToSell;
    remainingSell -= qtyToSell;
  }

  return { updatedLots: lots, realizedProfit };
}
