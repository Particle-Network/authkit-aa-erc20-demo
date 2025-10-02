interface ConnectionStatusProps {
  connected: boolean;
}

export function ConnectionStatus({ connected }: ConnectionStatusProps) {
  return (
    <div className="flex justify-center mb-4">
      <div
        className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
          connected
            ? "bg-green-900/30 text-green-400 border border-green-500/50"
            : "bg-gray-800 text-gray-400 border border-gray-600"
        }`}
      >
        {connected ? "🟢 Connected" : "⚪ Disconnected"}
      </div>
    </div>
  );
}
