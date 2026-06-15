const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);

// Configure Socket.io and allow our React frontend to connect
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // The default Vite frontend port
    methods: ["GET", "POST"]
  }
});

// The 5 supported stocks required by the assignment[cite: 1]
const SUPPORTED_STOCKS = ['GOOG', 'TSLA', 'AMZN', 'META', 'NVDA'];

// Initial base prices for our random number generator
let currentPrices = {
  GOOG: 140.50,
  TSLA: 185.00,
  AMZN: 175.25,
  META: 480.10,
  NVDA: 850.75
};

// Listen for connections from the React dashboard
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // When a user dashboard subscribes to a stock, put them in a specific "room"
  socket.on('subscribe', (ticker) => {
    if (SUPPORTED_STOCKS.includes(ticker)) {
      socket.join(ticker);
      console.log(`Socket ${socket.id} subscribed to ${ticker}`);
      
      // Immediately send the current price to the user so they don't wait 1 second
      socket.emit('priceUpdate', { ticker, price: currentPrices[ticker] });
    }
  });

  // Our Novel Feature: Listen for Escrow Orders
  socket.on('createEscrow', (order) => {
    console.log(`Escrow Order Locked for ${order.user}: Buy ${order.ticker} at $${order.targetPrice}`);
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

// The Engine: Update prices with a random number generator every second[cite: 1]
setInterval(() => {
  SUPPORTED_STOCKS.forEach(ticker => {
    // Generate a random price fluctuation between -1.50 and +1.50
    const change = (Math.random() * 3) - 1.5; 
    currentPrices[ticker] = Math.max(1, currentPrices[ticker] + change); // Prevent negative prices

    // Broadcast the new price asynchronously ONLY to users who subscribed to this specific stock room[cite: 1]
    io.to(ticker).emit('priceUpdate', {
      ticker: ticker,
      price: currentPrices[ticker]
    });
  });
}, 1000);

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Escrow Broker Market Engine running on port ${PORT}`);
});