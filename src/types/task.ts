// ============================================
// TYPE DEFINITIONS FOR BLOCKCHAIN TODO APP
// ============================================
// This file defines TypeScript interfaces (types) that describe
// the shape of data used throughout the application.
// TypeScript uses these to catch errors at compile-time.

// Task Interface
// --------------
// Defines the structure of a task/note stored on the blockchain
export interface Task {
  // Unique identifier for the task (e.g., "task_1234567890_abc123")
  id: string;
  
  // Task title - the main heading (e.g., "Buy groceries")
  title: string;
  
  // Task description - additional details about the task
  description: string;
  
  // Completion status - true if task is done, false if still pending
  completed: boolean;
  
  // Timestamp when task was created (milliseconds since epoch)
  // Example: 1677649423000 = March 1, 2023
  createdAt: number;
  
  // Timestamp when task was last modified (milliseconds since epoch)
  updatedAt: number;
  
  // IPFS hash where task content is stored
  // IPFS = InterPlanetary File System (decentralized storage)
  // Example: "QmT5NvUtoM5nWFfrQdVrFtvGfKFmG7AHE8P34isapyhCxX"
  ipfsHash: string;
  
  // Blockchain transaction hash that created/modified this task
  // Example: "0x1234567890abcdef..."
  transactionHash: string;
  
  // Block number where this transaction was included
  // Blockchain is a chain of blocks; each block has a sequential number
  blockNumber: number;
  
  // Wallet address of the user who owns this task
  // Example: "0xabcdef1234567890..."
  owner: string;
}

// BlockchainStatus Interface
// ---------------------------
// Defines the structure of blockchain connection status information
export interface BlockchainStatus {
  // Whether wallet is currently connected (true) or not (false)
  connected: boolean;
  
  // User's wallet address when connected, null when disconnected
  // Uses union type: string OR null
  address: string | null;
  
  // Account balance as a string (e.g., "10.5" for 10.5 ETH)
  // Stored as string to avoid JavaScript floating point precision issues
  balance: string;
  
  // Name of the blockchain network (e.g., "Ethereum Mainnet", "Mock Testnet")
  network: string;
  
  // Current height (number) of the blockchain
  // Each new block increments this number
  blockHeight: number;
}

// TransactionReceipt Interface
// -----------------------------
// Defines the structure of a blockchain transaction receipt
// Returned after creating, updating, or deleting a task
export interface TransactionReceipt {
  // Unique transaction hash (like a transaction ID)
  // Example: "0x9876543210fedcba..."
  hash: string;
  
  // Block number where this transaction was included
  blockNumber: number;
  
  // Timestamp when transaction was processed (milliseconds since epoch)
  timestamp: number;
  
  // Transaction status - can be one of three values:
  // 'pending': transaction submitted but not yet confirmed
  // 'confirmed': transaction successfully added to blockchain
  // 'failed': transaction encountered an error
  // Uses union type with literal strings
  status: 'pending' | 'confirmed' | 'failed';
}