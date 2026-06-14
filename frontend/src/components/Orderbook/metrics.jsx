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

function Orderbook() {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#0b1220] p-5 shadow-lg">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">
          ORDER BOOK
        </h2>

        <MoreHorizontal
          size={18}
          className="cursor-pointer text-slate-400"
        />
      </div>

      <div className="grid grid-cols-2 gap-8">

        {/* Bids */}
        <div>
          <h3 className="mb-4 text-green-500 font-semibold">
            BIDS
          </h3>

          <div className="mb-3 grid grid-cols-3 text-sm text-slate-400">
            <span>Price</span>
            <span>Qty</span>
            <span>Total</span>
          </div>

          {bids.map((bid, index) => (
            <div
              key={index}
              className="relative mb-2 grid grid-cols-3 overflow-hidden rounded-md"
            >
              <div
                className="absolute inset-0 bg-green-500/10"
                style={{
                  width: `${(bid.total / 1300) * 100}%`,
                }}
              />

              <span className="relative py-2 text-green-400">
                {bid.price}
              </span>

              <span className="relative py-2 text-white">
                {bid.qty}
              </span>

              <span className="relative py-2 text-white">
                {bid.total.toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        {/* Asks */}
        <div>
          <h3 className="mb-4 text-red-500 font-semibold">
            ASKS
          </h3>

          <div className="mb-3 grid grid-cols-3 text-sm text-slate-400">
            <span>Price</span>
            <span>Qty</span>
            <span>Total</span>
          </div>

          {asks.map((ask, index) => (
            <div
              key={index}
              className="relative mb-2 grid grid-cols-3 overflow-hidden rounded-md"
            >
              <div
                className="absolute right-0 top-0 h-full bg-red-500/10"
                style={{
                  width: `${(ask.total / 1300) * 100}%`,
                }}
              />

              <span className="relative py-2 text-red-400">
                {ask.price}
              </span>

              <span className="relative py-2 text-white">
                {ask.qty}
              </span>

              <span className="relative py-2 text-white">
                {ask.total.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Mid Price */}
      <div className="mt-8 text-center">
        <h1 className="text-4xl font-bold text-green-400">
          22,320.50
        </h1>

        <p className="mt-2 text-green-500">
          +1.30 (+0.01%)
        </p>
      </div>
    </div>
  );
}

export default Orderbook;