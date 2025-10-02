interface LoginCardProps {
  onLogin: () => void;
}

export function LoginCard({ onLogin }: LoginCardProps) {
  return (
    <div className="text-center">
      <div className="bg-gray-800/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-700 mb-6">
        <div className="mb-6">
          <div className="text-6xl mb-4">🔐</div>
          <h2 className="text-2xl font-bold text-white mb-3">Get Started</h2>
          <p className="text-gray-400 mb-6">
            Sign in with your social account to create a smart account and start
            sending gasless transactions.
          </p>
        </div>
        <button
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3 px-8 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg"
          onClick={onLogin}
        >
          Sign in with Particle
        </button>
      </div>
    </div>
  );
}
