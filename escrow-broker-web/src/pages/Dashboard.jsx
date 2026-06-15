import React, { useState, useEffect } from 'react';
import { useStockData } from '../hooks/useStockData';

export default function Dashboard({ userEmail }) {
  const [subscriptions, setSubscriptions] = useState(['TSLA', 'GOOG']); // Default subs
  const { stockPrices, subscribeToStock, placeEscrowOrder } = useStockData(subscriptions);
  const [targetPrice, setTargetPrice] = useState('');
  const [selectedEscrowStock, setSelectedEscrowStock] = useState('TSLA');

  useEffect(() => {
    subscriptions.forEach(ticker => subscribeToStock(ticker));
  }, [subscriptions]);

  const handleEscrowSubmit = (e) => {
    e.preventDefault();
    placeEscrowOrder({
      user: userEmail,
      ticker: selectedEscrowStock,
      targetPrice: parseFloat(targetPrice),
      status: 'pending'
    });
    alert(`Escrow Locked: Will buy ${selectedEscrowStock} if price hits $${targetPrice}`);
    setTargetPrice('');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <header className="mb-8 border-b border-gray-700 pb-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold">Escrow Broker Web</h1>
        <span className="text-sm text-gray-400">Logged in as: {userEmail}</span>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-4">Your Subscriptions</h2>
          <div className="space-y-4">
            {subscriptions.map(ticker => (
              <div key={ticker} className="flex justify-between items-center bg-gray-700 p-4 rounded">
                <span className="font-bold text-lg">{ticker}</span>
                <span className="text-green-400 font-mono text-xl">
                  ${stockPrices[ticker] ? stockPrices[ticker].toFixed(2) : 'Loading...'}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gray-800 p-6 rounded-lg shadow-lg border border-blue-500">
          <h2 className="text-xl font-semibold mb-2 text-blue-400">Guarded Escrow Order</h2>
          <p className="text-sm text-gray-400 mb-6">Funds will be locked and executed conditionally.</p>
          
          <form onSubmit={handleEscrowSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Select Asset</label>
              <select 
                className="w-full bg-gray-700 p-2 rounded text-white"
                value={selectedEscrowStock}
                onChange={(e) => setSelectedEscrowStock(e.target.value)}
              >
                {subscriptions.map(ticker => (
                  <option key={ticker} value={ticker}>{ticker}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Target Execution Price ($)</label>
              <input 
                type="number" 
                step="0.01"
                required
                className="w-full bg-gray-700 p-2 rounded text-white"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                placeholder="e.g. 150.00"
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-500 font-bold py-2 px-4 rounded transition"
            >
              Lock Funds & Create Escrow
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}