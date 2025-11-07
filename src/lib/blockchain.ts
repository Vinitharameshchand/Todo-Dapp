// Import TypeScript interfaces that define our data structures
// Task: structure of a task/note
// BlockchainStatus: wallet connection information
// TransactionReceipt: transaction result information
import { Task, BlockchainStatus, TransactionReceipt } from '@/types/task';

// Import the IPFS service for decentralized storage
// IPFS stores task content off-chain to reduce blockchain storage costs
import { ipfsService } from './ipfs';

/**
 * ==================================================
 * MOCK BLOCKCHAIN SERVICE CLASS
 * ==================================================
 * This service simulates blockchain operations without requiring
 * actual Web3 connection or cryptocurrency. In a real app, this
 * would connect to Ethereum, Polygon, or another blockchain.
 * 
 * What it does:
 * - Simulates wallet connection/disconnection
 * - Creates, reads, updates, and deletes tasks
 * - Generates mock transaction hashes and block numbers
 * - Stores task content in mock IPFS storage
 */
export class BlockchainService {
  // ===== CLASS PROPERTIES (PRIVATE) =====
  // Private means these can only be accessed within this class
  
  // Map (like a dictionary/object) to store all tasks
  // Key: task ID (string), Value: Task object
  // Map provides O(1) lookup performance
  private tasks: Map<string, Task> = new Map();
  
  // Currently connected wallet address (null when not connected)
  private currentAddress: string | null = null;
  
  // Boolean flag for connection status
  private connected: boolean = false;
  
  // Mock blockchain height (increases with each transaction)
  // Real blockchains have millions of blocks
  private blockHeight: number = 1000000;
  
  // Counter for tracking number of transactions
  private transactionCounter: number = 0;
  
  // Mock wallet balance in ETH
  private balance: string = '10.5';

  /**
   * ===== CONNECT TO WALLET =====
   * Simulates connecting to a blockchain wallet (like MetaMask)
   * In a real app, this would trigger a wallet popup
   * 
   * @returns Promise<string> - Returns the wallet address
   */
  async connect(): Promise<string> {
    // Simulate network delay (800 milliseconds)
    // await pauses execution until the promise resolves
    await this.delay(800);
    
    // Generate a mock Ethereum-style wallet address
    // 0x prefix + 40 hexadecimal characters
    this.currentAddress = `0x${this.generateAddress()}`;
    
    // Update connection status to true
    this.connected = true;
    
    // Return the generated address
    return this.currentAddress;
  }

  /**
   * ===== DISCONNECT WALLET =====
   * Disconnects the wallet and clears connection state
   * This is synchronous (no await needed)
   */
  disconnect(): void {
    // Clear the wallet address
    this.currentAddress = null;
    
    // Set connection status to false
    this.connected = false;
  }

  /**
   * ===== GET BLOCKCHAIN STATUS =====
   * Returns current connection and blockchain information
   * 
   * @returns BlockchainStatus object with current state
   */
  getStatus(): BlockchainStatus {
    // Return an object matching the BlockchainStatus interface
    return {
      connected: this.connected,
      address: this.currentAddress,
      balance: this.balance,
      network: 'Mock Testnet', // Simulated network name
      blockHeight: this.blockHeight,
    };
  }

  /**
   * ===== CREATE NEW TASK =====
   * Creates a new task and "stores it on the blockchain"
   * In reality, creates a blockchain transaction and stores
   * task content on IPFS
   * 
   * @param title - Task title
   * @param description - Task description
   * @returns Promise<TransactionReceipt> - Transaction confirmation
   * @throws Error if wallet not connected
   */
  async createTask(title: string, description: string): Promise<TransactionReceipt> {
    // Guard clause: check if wallet is connected
    // Throw error if not connected (prevents unauthorized actions)
    if (!this.connected || !this.currentAddress) {
      throw new Error('Wallet not connected');
    }

    // Simulate transaction processing time (1 second)
    await this.delay(1000);

    // Upload task content to IPFS
    // IPFS returns a unique hash that points to the content
    // This keeps blockchain lightweight (only store hash, not full content)
    const ipfsHash = await ipfsService.upload({
      title,
      description,
      timestamp: Date.now(), // Current time in milliseconds
    });

    // Generate unique identifiers for this task
    const taskId = this.generateId(); // Unique task ID
    const transactionHash = this.generateTransactionHash(); // Fake transaction hash
    
    // Increment block height (simulates new block being mined)
    this.blockHeight++;

    // Create the complete task object
    const task: Task = {
      id: taskId,
      title,
      description,
      completed: false, // New tasks start as incomplete
      createdAt: Date.now(), // Current timestamp
      updatedAt: Date.now(), // Same as createdAt initially
      ipfsHash, // Hash from IPFS upload
      transactionHash, // Blockchain transaction ID
      blockNumber: this.blockHeight, // Block where transaction was included
      owner: this.currentAddress, // Wallet address of creator
    };

    // Store task in our Map (simulates blockchain storage)
    // set() adds or updates a key-value pair
    this.tasks.set(taskId, task);

    // Return transaction receipt (confirmation of successful transaction)
    return {
      hash: transactionHash,
      blockNumber: this.blockHeight,
      timestamp: Date.now(),
      status: 'confirmed', // Transaction was successful
    };
  }

  /**
   * ===== UPDATE EXISTING TASK =====
   * Updates a task's title, description, or completion status
   * Creates a new blockchain transaction
   * 
   * @param taskId - ID of task to update
   * @param updates - Object with fields to update
   * @returns Promise<TransactionReceipt> - Transaction confirmation
   * @throws Error if wallet not connected, task not found, or not authorized
   */
  async updateTask(taskId: string, updates: Partial<Pick<Task, 'title' | 'description' | 'completed'>>): Promise<TransactionReceipt> {
    // Check wallet connection
    if (!this.connected || !this.currentAddress) {
      throw new Error('Wallet not connected');
    }

    // Retrieve the task from storage
    // get() returns undefined if key doesn't exist
    const task = this.tasks.get(taskId);
    
    // Check if task exists
    if (!task) {
      throw new Error('Task not found');
    }

    // Authorization check: only task owner can update
    // This is a basic access control mechanism
    if (task.owner !== this.currentAddress) {
      throw new Error('Not authorized to update this task');
    }

    // Simulate transaction processing time
    await this.delay(1000);

    // Upload updated content to IPFS
    // Uses nullish coalescing (??) to keep existing values if not updated
    const ipfsHash = await ipfsService.upload({
      title: updates.title ?? task.title, // Use new title or keep existing
      description: updates.description ?? task.description,
      completed: updates.completed ?? task.completed,
      timestamp: Date.now(),
    });

    // Generate new transaction hash and increment block height
    const transactionHash = this.generateTransactionHash();
    this.blockHeight++;

    // Create updated task object
    // Spread operator (...) copies all properties from original task
    // Then we override with updates and new metadata
    const updatedTask: Task = {
      ...task, // Copy all existing properties
      ...updates, // Override with new values
      ipfsHash, // New IPFS hash for updated content
      transactionHash, // New transaction hash
      blockNumber: this.blockHeight, // New block number
      updatedAt: Date.now(), // Update timestamp
    };

    // Save updated task (replaces old version)
    this.tasks.set(taskId, updatedTask);

    // Return transaction receipt
    return {
      hash: transactionHash,
      blockNumber: this.blockHeight,
      timestamp: Date.now(),
      status: 'confirmed',
    };
  }

  /**
   * ===== DELETE TASK =====
   * Removes a task from the blockchain
   * Creates a transaction to record the deletion
   * 
   * @param taskId - ID of task to delete
   * @returns Promise<TransactionReceipt> - Transaction confirmation
   * @throws Error if wallet not connected, task not found, or not authorized
   */
  async deleteTask(taskId: string): Promise<TransactionReceipt> {
    // Check wallet connection
    if (!this.connected || !this.currentAddress) {
      throw new Error('Wallet not connected');
    }

    // Retrieve task
    const task = this.tasks.get(taskId);
    
    // Check if task exists
    if (!task) {
      throw new Error('Task not found');
    }

    // Authorization check: only owner can delete
    if (task.owner !== this.currentAddress) {
      throw new Error('Not authorized to delete this task');
    }

    // Simulate transaction processing (slightly faster than create/update)
    await this.delay(800);

    // Generate transaction hash and increment block
    const transactionHash = this.generateTransactionHash();
    this.blockHeight++;

    // Delete task from storage
    // delete() removes the key-value pair
    this.tasks.delete(taskId);

    // Return transaction receipt
    return {
      hash: transactionHash,
      blockNumber: this.blockHeight,
      timestamp: Date.now(),
      status: 'confirmed',
    };
  }

  /**
   * ===== GET ALL TASKS FOR CURRENT USER =====
   * Retrieves all tasks owned by the connected wallet
   * 
   * @returns Promise<Task[]> - Array of tasks
   */
  async getTasks(): Promise<Task[]> {
    // If not connected, return empty array
    if (!this.connected || !this.currentAddress) {
      return [];
    }

    // Simulate network delay for fetching data
    await this.delay(300);

    // Convert Map values to array, filter by owner, and sort by creation date
    return Array.from(this.tasks.values()) // Get all tasks as array
      .filter(task => task.owner === this.currentAddress) // Only current user's tasks
      .sort((a, b) => b.createdAt - a.createdAt); // Sort newest first
  }

  /**
   * ===== GET SINGLE TASK BY ID =====
   * Retrieves a specific task
   * 
   * @param taskId - ID of task to retrieve
   * @returns Promise<Task | null> - Task object or null if not found
   */
  async getTask(taskId: string): Promise<Task | null> {
    // Simulate network delay
    await this.delay(200);
    
    // Return task or null if not found
    // || operator: if get() returns undefined, return null instead
    return this.tasks.get(taskId) || null;
  }

  /**
   * ===== GET TASK CONTENT FROM IPFS =====
   * Retrieves the actual content stored on IPFS
   * 
   * @param ipfsHash - IPFS hash pointing to content
   * @returns Promise<any> - Content object
   */
  async getTaskContent(ipfsHash: string): Promise<any> {
    // Delegate to IPFS service
    return await ipfsService.retrieve(ipfsHash);
  }

  // ========================================
  // PRIVATE HELPER METHODS
  // ========================================
  // These methods are only used internally within this class

  /**
   * Generate unique task ID
   * Format: "task_" + timestamp + "_" + random string
   */
  private generateId(): string {
    return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Generate mock Ethereum transaction hash
   * Format: "0x" + 64 hexadecimal characters
   */
  private generateTransactionHash(): string {
    // Increment counter for tracking
    this.transactionCounter++;
    
    // Generate 64-character hex string
    return `0x${this.generateHash(64)}`;
  }

  /**
   * Generate mock Ethereum wallet address
   * Format: 40 hexadecimal characters (no 0x prefix)
   */
  private generateAddress(): string {
    return this.generateHash(40);
  }

  /**
   * Generate random hexadecimal hash
   * Used for transaction hashes and addresses
   * 
   * @param length - Number of characters to generate
   * @returns Random hex string
   */
  private generateHash(length: number): string {
    // Hexadecimal characters (0-9 and a-f)
    const chars = '0123456789abcdef';
    let result = '';
    
    // Loop to build string of specified length
    for (let i = 0; i < length; i++) {
      // Pick random character from chars
      // Math.random() generates 0 to 0.999...
      // Multiply by chars.length and floor to get index
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    return result;
  }

  /**
   * Simulate network delay
   * Returns a Promise that resolves after specified milliseconds
   * 
   * @param ms - Milliseconds to wait
   * @returns Promise that resolves after delay
   */
  private delay(ms: number): Promise<void> {
    // Create new Promise that resolves after timeout
    // setTimeout schedules a function to run after ms milliseconds
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// ========================================
// SINGLETON INSTANCE EXPORT
// ========================================
// Create and export a single instance of BlockchainService
// This ensures the entire app uses the same service instance
// (same connected wallet, same tasks, etc.)
// 
// This is the "Singleton Pattern" - only one instance exists
export const blockchainService = new BlockchainService();