export function Header() {
  return (
    <div className="text-center mb-6">
      <h1 className="text-4xl lg:text-5xl font-extrabold text-white mb-2 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
        Particle Network AA Demo
      </h1>
      <p className="text-gray-300 text-base lg:text-lg mb-4">
        Account Abstraction with ERC-20 Gas Payments on Base
      </p>
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-3 border border-gray-700 max-w-4xl mx-auto">
        <p className="text-gray-400 text-xs lg:text-sm leading-relaxed">
          This demo showcases{" "}
          <span className="text-purple-400 font-semibold">
            Particle Network&apos;s Account Abstraction
          </span>{" "}
          capabilities. Send transactions and pay gas fees using{" "}
          <span className="text-green-400 font-semibold">ERC-20 tokens</span>{" "}
          instead of native ETH.
        </p>
      </div>
    </div>
  );
}
