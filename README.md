# Escrow Broker Dashboard

A full-stack simulation of a stock brokerage platform featuring a real-time market engine and conditional escrow execution. Built for the Escrow Stack technical assignment.

## 🚀 Features

* **Real-Time Market Engine:** A Node.js backend that simulates live market conditions, updating stock prices asynchronously.
* **Guarded Escrow Orders:** Users can lock funds into an escrow smart-contract. The system monitors live prices and instantly executes the trade once the target price condition is met.
* **Interactive Dashboard:** A responsive React frontend that allows users to place orders, view live price fluctuations, and track their available vs. locked escrow balances.

## 💻 Tech Stack

* **Frontend:** React, Vite, Tailwind CSS
* **Backend:** Node.js
* **Architecture:** Asynchronous event-driven price updates and conditional execution logic.

## 🛠️ How to Run Locally

### 1. Start the Backend Market Engine
Navigate to the API folder, install dependencies, and start the server:
```bash
cd escrow-broker-api
npm install
node server.js
