export const TransactionStatus = {
  Pending: "PENDING",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;

export type TransactionStatusType =
  (typeof TransactionStatus)[keyof typeof TransactionStatus];

interface BaseTransaction {
  id: string;
  timestamp: number;
  status: TransactionStatusType;
  amount: number;
}

export interface FiatTransaction extends BaseTransaction {
  type: "FIAT";
  currency: "USD" | "EUR" | "NGN";
  bankName: string;
  routingNumber: string;
}

export interface CryptoTransaction extends BaseTransaction {
  type: "CRYPTO";
  asset: "BTC" | "ETH" | "SOL";
  walletAddress: string;
  gasFee: number;
}

export type Transaction = FiatTransaction | CryptoTransaction;

export interface MarketFeedResponse<T> {
  source: string;
  lastUpdated: number;
  payload: T;
}
export const btcPriceFeed: MarketFeedResponse<{
  priceUSD: number;
  twentyFourHourVolume: number;
}> = {
  source: "Binance API",
  lastUpdated: Date.now(),
  payload: {
    priceUSD: 94549.0,
    twentyFourHourVolume: 1250000000,
  },
};

export function isCryptoTransaction(tx: Transaction): tx is CryptoTransaction {
  return tx.type === "CRYPTO";
}

export function isFiatTransaction(tx: Transaction): tx is FiatTransaction {
  return tx.type === "FIAT";
}

export function calculateTotalGas(transactions: Transaction[]): number {
  let totalGas = 0;
  transactions.forEach((tx) => {
    if (isCryptoTransaction(tx)) {
      totalGas += tx.gasFee;
    }
  });
  return totalGas;
}

export const mockTransactionHistory: Transaction[] = [
  {
    id: "tx-fiat-001",
    timestamp: 1774872000,
    status: "COMPLETED",
    amount: 5000.0,
    type: "FIAT",
    currency: "USD",
    bankName: "Chase Bank",
    routingNumber: "021000021",
  },
  {
    id: "tx-crypto-002",
    timestamp: 1774958400,
    status: "COMPLETED",
    amount: 0.45,
    type: "CRYPTO",
    asset: "ETH",
    walletAddress: "0x71C...3a93",
    gasFee: 0.0042,
  },
  {
    id: "tx-fiat-003",
    timestamp: 1775044800,
    status: "PENDING",
    amount: 250000,
    type: "FIAT",
    currency: "NGN",
    bankName: "Zenith Bank",
    routingNumber: "057150013",
  },
  {
    id: "tx-crypto-004",
    timestamp: 1775131200,
    status: "FAILED",
    amount: 0.015,
    type: "CRYPTO",
    asset: "BTC",
    walletAddress: "bc1qxy2kg...p0q",
    gasFee: 0.0005,
  },
];

export function generateTransactionSummaries(history: Transaction[]): string[] {
  return history.map((transact) => {
    if (isFiatTransaction(transact)) {
      return `Fiat recieved via ${transact.bankName}`;
    } else {
      return `Crypto transferred to ${transact.walletAddress}`;
    }
  });
}

export interface PortfolioState {
  userAddress: string;
  isNetworkLoading: boolean;
  transactions: Transaction[];
  marketPrices: Record<"BTC" | "ETH" | "SOL", number>;
}
