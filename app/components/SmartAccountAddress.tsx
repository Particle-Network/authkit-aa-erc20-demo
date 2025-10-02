interface SmartAccountAddressProps {
  address: string;
}

export function SmartAccountAddress({ address }: SmartAccountAddressProps) {
  return (
    <div className="bg-gray-800/80 backdrop-blur-sm p-4 rounded-xl border border-gray-700">
      <div className="text-sm text-gray-400 mb-1">Smart Account Address</div>
      <div className="font-mono text-white text-sm break-all bg-gray-900/50 p-3 rounded-lg border border-gray-600">
        {address}
      </div>
    </div>
  );
}
