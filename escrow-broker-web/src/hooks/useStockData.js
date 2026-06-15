import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000', { autoConnect: false });

export const useStockData = (subscriptions) => {
  const [stockPrices, setStockPrices] = useState({});

  useEffect(() => {
    socket.connect();

    socket.on('priceUpdate', (data) => {
      setStockPrices((prev) => ({
        ...prev,
        [data.ticker]: data.price,
      }));
    });

    return () => {
      socket.off('priceUpdate');
      socket.disconnect();
    };
  }, []);

  const subscribeToStock = (ticker) => {
    socket.emit('subscribe', ticker);
  };

  const placeEscrowOrder = (orderConfig) => {
    socket.emit('createEscrow', orderConfig);
  };

  return { stockPrices, subscribeToStock, placeEscrowOrder };
};