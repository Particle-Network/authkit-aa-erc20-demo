export function InstructionsCard() {
  return (
    <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-4">
      <h3 className="text-blue-400 font-semibold mb-2 flex items-center gap-2">
        <span>ℹ️</span> How it works
      </h3>
      <ol className="text-gray-300 text-sm space-y-1 list-decimal list-inside">
        <li>Enter a recipient address</li>
        <li>Available tokens will load automatically</li>
        <li>Select a token with available balance to pay gas fees</li>
        <li>Click send to execute the transaction</li>
      </ol>
    </div>
  );
}
