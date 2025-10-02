/* eslint-disable @typescript-eslint/no-explicit-any */
import { formatUnits } from "viem";

interface TokenSelectorProps {
  tokens: any[];
  selectedIndex: number | null;
  onSelectToken: (index: number) => void;
}

export function TokenSelector({
  tokens,
  selectedIndex,
  onSelectToken,
}: TokenSelectorProps) {
  if (tokens.length === 0) return null;

  return (
    <div className="mb-6">
      <label className="block text-white text-sm font-semibold mb-3">
        💰 Select Token for Gas Payment
      </label>
      <div className="space-y-2 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
        {tokens
          .map((quote: any, index: number) => ({
            quote,
            originalIndex: index,
          }))
          .sort((a, b) => {
            const balanceA = BigInt(a.quote.balance);
            const balanceB = BigInt(b.quote.balance);
            return balanceB > balanceA ? 1 : balanceB < balanceA ? -1 : 0;
          })
          .map(({ quote, originalIndex: index }) => {
            const symbol = quote.tokenInfo?.symbol || "Unknown";
            const decimals = quote.tokenInfo?.decimals || 18;
            const fee = formatUnits(BigInt(quote.fee), decimals);
            const balance = formatUnits(BigInt(quote.balance), decimals);
            const hasBalance = quote.balance !== "0";

            return (
              <button
                key={index}
                onClick={() => onSelectToken(index)}
                disabled={!hasBalance}
                className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                  selectedIndex === index
                    ? "border-purple-500 bg-purple-900/40 shadow-lg shadow-purple-500/20"
                    : hasBalance
                    ? "border-gray-600 bg-gray-700/50 hover:border-purple-400 hover:bg-gray-700"
                    : "border-gray-700 bg-gray-800/30 opacity-50 cursor-not-allowed"
                }`}
              >
                <div className="flex justify-between items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="font-bold text-white text-base">
                        {symbol}
                      </div>
                      {selectedIndex === index && (
                        <span className="text-[10px] bg-purple-500 text-white px-1.5 py-0.5 rounded-full">
                          Selected
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-gray-400">
                      Fee:{" "}
                      <span className="text-gray-300 font-mono">
                        {parseFloat(fee).toFixed(6)}
                      </span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div
                      className={`text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap ${
                        hasBalance
                          ? "bg-green-900/30 text-green-400"
                          : "bg-red-900/30 text-red-400"
                      }`}
                    >
                      {hasBalance
                        ? parseFloat(balance).toFixed(4)
                        : "No balance"}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
      </div>
    </div>
  );
}
