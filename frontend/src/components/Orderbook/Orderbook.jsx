import { MoreHorizontal } from "lucide-react";

const bids = [
  { price: "22,320.00", qty: 100, total: 1250 },
  { price: "22,310.00", qty: 250, total: 1150 },
  { price: "22,300.00", qty: 300, total: 900 },
  { price: "22,290.00", qty: 200, total: 600 },
  { price: "22,280.00", qty: 100, total: 400 },
];

const asks = [
  { price: "22,330.00", qty: 150, total: 150 },
  { price: "22,340.00", qty: 200, total: 350 },
  { price: "22,350.00", qty: 300, total: 650 },
  { price: "22,360.00", qty: 250, total: 900 },
  { price: "22,370.00", qty: 400, total: 1300 },
];

const formatValue = (value) => value.toLocaleString();

const Orderbook = () => {
  const bestBid = Number(bids[0].price.replace(/,/g, ""));
  const bestAsk = Number(asks[0].price.replace(/,/g, ""));
  const midPrice = ((bestBid + bestAsk) / 2).toFixed(2);
  const maxQty = Math.max(...bids.map((item) => item.qty), ...asks.map((item) => item.qty));

  return (
    <div className="bg-[#0b1220] p-5 shadow-2xl shadow-cyan-950/20 border border-slate-700 rounded-3xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-slate-400 uppercase tracking-[0.25em] text-[11px] mb-1">Order Book</p>
          <h2 className="text-white text-xl font-semibold">Live Market Depth</h2>
        </div>
        <MoreHorizontal
          size={18}
          className="cursor-pointer text-slate-400 transition hover:text-white"
        />
      </div>

      <div className="mt-5 rounded-3xl border border-slate-800 bg-slate-950/40 p-4">
        <div className="grid grid-cols-3 gap-4 text-slate-400 text-xs uppercase tracking-[0.2em]">
          <div className="rounded-2xl bg-slate-900/80 p-3">
            <p className="text-[10px] mb-1">Spread</p>
            <p className="text-white text-sm font-semibold">${(bestAsk - bestBid).toFixed(2)}</p>
          </div>
          <div className="rounded-2xl bg-slate-900/80 p-3">
            <p className="text-[10px] mb-1">Mid Price</p>
            <p className="text-cyan-300 text-sm font-semibold">${midPrice}</p>
          </div>
          <div className="rounded-2xl bg-slate-900/80 p-3">
            <p className="text-[10px] mb-1">Top Levels</p>
            <p className="text-white text-sm font-semibold">5 / Side</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <section className="rounded-3xl border border-green-500/15 bg-green-500/5 p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-green-300 uppercase text-[11px] tracking-[0.2em] mb-1">Bids</p>
              <h3 className="text-white font-semibold text-lg">Buy Interest</h3>
            </div>
            <span className="text-slate-400 text-xs">Best: {bids[0].price}</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-slate-500 uppercase tracking-[0.2em] text-[11px] mb-3 px-1">
            <span>Price</span>
            <span>Qty</span>
            <span>Total</span>
          </div>

          <div className="space-y-2">
            {bids.map((bid) => {
              const width = Math.max(12, (bid.qty / maxQty) * 100);
              return (
                <div key={bid.price} className="relative overflow-hidden rounded-2xl bg-slate-900/70 px-3 py-2">
                  <div
                    className="absolute inset-y-0 left-0 rounded-l-2xl bg-green-500/10"
                    style={{ width: `${width}%` }}
                  />
                  <div className="relative grid grid-cols-3 gap-2 text-sm text-white">
                    <span className="font-medium">{bid.price}</span>
                    <span className="text-slate-300">{formatValue(bid.qty)}</span>
                    <span className="text-slate-300">{formatValue(bid.total)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-3xl border border-red-500/15 bg-red-500/5 p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-red-300 uppercase text-[11px] tracking-[0.2em] mb-1">Asks</p>
              <h3 className="text-white font-semibold text-lg">Sell Interest</h3>
            </div>
            <span className="text-slate-400 text-xs">Best: {asks[0].price}</span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-slate-500 uppercase tracking-[0.2em] text-[11px] mb-3 px-1">
            <span>Price</span>
            <span>Qty</span>
            <span>Total</span>
          </div>

          <div className="space-y-2">
            {asks.map((ask) => {
              const width = Math.max(12, (ask.qty / maxQty) * 100);
              return (
                <div key={ask.price} className="relative overflow-hidden rounded-2xl bg-slate-900/70 px-3 py-2">
                  <div
                    className="absolute inset-y-0 left-0 rounded-l-2xl bg-red-500/10"
                    style={{ width: `${width}%` }}
                  />
                  <div className="relative grid grid-cols-3 gap-2 text-sm text-white">
                    <span className="font-medium">{ask.price}</span>
                    <span className="text-slate-300">{formatValue(ask.qty)}</span>
                    <span className="text-slate-300">{formatValue(ask.total)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Orderbook;
