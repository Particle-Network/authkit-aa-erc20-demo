/* eslint-disable @typescript-eslint/no-explicit-any */
import { TokenSelector } from "./TokenSelector";

interface TransactionFormProps {
  recipientAddress: string;
  onRecipientChange: (address: string) => void;
  availableTokens: any[];
  selectedTokenIndex: number | null;
  onSelectToken: (index: number) => void;
  isSending: boolean;
  isLoadingTokens: boolean;
  onSend: () => void;
  transactionHash: string | null;
}

export function TransactionForm({
  recipientAddress,
  onRecipientChange,
  availableTokens,
  selectedTokenIndex,
  onSelectToken,
  isSending,
  isLoadingTokens,
  onSend,
  transactionHash,
}: TransactionFormProps) {
  return (
    <div className="bg-gray-800/80 backdrop-blur-sm p-6 rounded-xl shadow-2xl border border-gray-700">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <span>💸</span> Send Transaction
      </h3>

      <div className="mb-6">
        <label className="block text-white text-sm font-semibold mb-2">
          Recipient Address
        </label>
        <input
          type="text"
          placeholder="0x..."
          value={recipientAddress}
          onChange={(e) => onRecipientChange(e.target.value)}
          className="w-full px-4 py-3 bg-gray-900/50 text-white rounded-lg border-2 border-gray-600 focus:outline-none focus:border-purple-500 transition-colors font-mono text-sm"
        />
        <div className="text-xs text-gray-400 mt-2">
          Transfer Amount:{" "}
          <span className="text-purple-400 font-semibold">0.00000001 ETH</span>
        </div>
      </div>

      {isLoadingTokens ? (
        <div className="mb-6 flex items-center justify-center py-8">
          <div className="flex flex-col items-center gap-3">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-500"></div>
            <p className="text-gray-400 text-sm">Loading available tokens...</p>
          </div>
        </div>
      ) : (
        <TokenSelector
          tokens={availableTokens}
          selectedIndex={selectedTokenIndex}
          onSelectToken={onSelectToken}
        />
      )}

      <button
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-4 px-6 rounded-xl transition duration-300 ease-in-out transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:hover:scale-100 text-lg"
        onClick={onSend}
        disabled={isSending || !recipientAddress || selectedTokenIndex === null}
      >
        {isSending ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin">⏳</span> Sending Transaction...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <span>🚀</span> Send Transaction
          </span>
        )}
      </button>

      {transactionHash && (
        <div className="mt-6 p-4 bg-green-900/30 border border-green-500/50 rounded-xl">
          <div className="flex items-start gap-2">
            <span className="text-2xl">✅</span>
            <div className="flex-1">
              <p className="text-green-400 font-semibold mb-2">
                Transaction Sent!
              </p>
              <p className="text-green-300 text-xs break-all font-mono bg-green-900/30 p-2 rounded">
                {transactionHash}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
