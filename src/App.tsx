import { useState } from "react";
import "./App.css";
import {
  mockTransactionHistory,
  generateTransactionSummaries,
  calculateTotalGas,
  type PortfolioState,
} from "./types/portfolio";

function App() {
  const [portfolio] = useState<PortfolioState>({
    userAddress: "0xAbigail...777",
    isNetworkLoading: false,
    transactions: mockTransactionHistory,
    marketPrices: { BTC: 94549, ETH: 3200, SOL: 145 },
  });
  const summaries = generateTransactionSummaries(mockTransactionHistory);

  const totalPortfolioValue = portfolio.transactions.reduce(
    (accumulator, tx) => {
      if (tx.type === "FIAT") {
        return accumulator + tx.amount;
      } else {
        const currentPrice = portfolio.marketPrices[tx.asset];
        const assetValue = tx.amount * currentPrice;
        return accumulator + assetValue;
      }
    },
    0,
  );
  const totalGasSpent = calculateTotalGas(portfolio.transactions);
  return (
    <div
      className="app-container"
      style={{ padding: "2rem", fontFamily: "sans-serif" }}
    >
      <header>
        <h1 style={{ color: "#111827", marginBottom: "0.5rem" }}>
          Fintech Portfolio Tracker
        </h1>
        <p style={{ color: "#6B7280", marginBottom: "2rem" }}>
          Secure Ledger System
        </p>
      </header>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1rem",
          marginBottom: "2rem",
          alignItems: "stretch",
        }}
      >
        <section
          style={{
            backgroundColor: "#10B981",
            color: "white",
            padding: "1.5rem",
            borderRadius: "12px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: "0.75rem",
              textTransform: "uppercase",
              opacity: 0.9,
            }}
          >
            Total Portfolio Value (USD)
          </h3>
          <p
            style={{
              margin: "0.5rem 0 0 0",
              fontSize: "1.75rem",
              fontWeight: "bold",
            }}
          >
            $
            {totalPortfolioValue.toLocaleString(undefined, {
              minimumFractionDigits: 2,
            })}
          </p>
        </section>
        <section
          style={{
            backgroundColor: "#EF4444",
            color: "white",
            padding: "1.25rem",
            borderRadius: "12px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: "0.75rem",
              textTransform: "uppercase",
              opacity: 0.9,
            }}
          >
            Total Crypto Gas Paid
          </h3>
          <p
            style={{
              margin: "0.5rem 0 0 0",
              fontSize: "1.75rem",
              fontWeight: "bold",
            }}
          >
            {totalGasSpent.toFixed(4)} Units
          </p>
        </section>
      </div>

      <main>
        <h2 style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>
          Recent Transaction Activity
        </h2>

        <div className="activity-list" style={{ display: "grid", gap: "1rem" }}>
          {summaries.map((summary, index) => (
            <div
              key={index}
              style={{
                padding: "1rem",
                borderRadius: "8px",
                border: "1px solid #E5E7EB",
                backgroundColor: "#F9FAFB",
                color: "#374151",
                fontWeight: "500",
              }}
            >
              {summary}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
