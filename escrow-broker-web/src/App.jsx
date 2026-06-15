import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';

function App() {
  const [email, setEmail] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setIsLoggedIn(true);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white p-4">
        <form onSubmit={handleLogin} className="bg-gray-800 p-8 rounded-lg shadow-xl max-w-md w-full border border-gray-700">
          <h2 className="text-2xl font-bold mb-2 text-center">Escrow Broker Portal</h2>
          <p className="text-gray-400 text-sm mb-6 text-center">Enter your email to access your trading desk</p>
          <div className="mb-4">
            <label className="block text-sm mb-2 text-gray-300">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full bg-gray-700 border border-gray-600 p-2 rounded text-white focus:outline-none focus:border-blue-500" 
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 font-bold py-2 px-4 rounded transition">
            Sign In
          </button>
        </form>
      </div>
    );
  }

  return <Dashboard userEmail={email} />;
}

export default App;