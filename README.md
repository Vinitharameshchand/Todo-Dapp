# 🚀 Blockchain Notes - Decentralized Todo DApp

A modern, feature-rich decentralized application (DApp) for task management built on blockchain technology with IPFS storage. This project demonstrates the power of Web3 technologies combined with a beautiful, responsive UI.

![Next.js](https://img.shields.io/badge/Next.js-15.3.5-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.0.0-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.x-38bdf8?style=flat-square&logo=tailwind-css)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Architecture](#project-architecture)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Components](#components)
- [Smart Contract Simulation](#smart-contract-simulation)
- [IPFS Integration](#ipfs-integration)
- [Contributing](#contributing)
- [License](#license)

## 🌟 Overview

**Blockchain Notes** is a decentralized task management application that simulates blockchain technology to create, update, and manage tasks. Each task is treated as a blockchain transaction with unique transaction hashes, block numbers, and IPFS storage for content persistence.

This project serves as an educational demonstration of:
- How blockchain-based applications work
- Integration of IPFS for decentralized storage
- Modern React patterns with TypeScript
- Beautiful UI/UX with animations and responsive design

## ✨ Features

### Core Features
- ✅ **Wallet Connection Simulation** - Mock wallet connection interface similar to MetaMask
- 📝 **Task Management** - Create, read, update, and delete tasks
- 🔗 **Blockchain Transactions** - Each operation generates a unique transaction hash
- 📦 **IPFS Storage** - Task content stored with mock IPFS hashes
- 🎨 **Beautiful UI** - Modern gradient design with smooth animations
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- ⚡ **Real-time Updates** - Instant UI updates with transaction confirmations
- 🎭 **Status Indicators** - Live network status, block height, and balance display

### UI/UX Features
- 🌈 Gradient backgrounds with animated effects
- ✨ Framer Motion animations for smooth transitions
- 🎯 Toast notifications for user feedback
- 📊 Statistics cards showing network information
- 🔖 Task badges showing completion status, timestamps, and blockchain data
- 🎪 Loading states and processing indicators

## 🛠️ Tech Stack

### Frontend Framework
- **Next.js 15.3.5** - React framework with App Router
- **React 19.0.0** - UI library with latest features
- **TypeScript 5.x** - Type-safe development

### Styling & UI
- **TailwindCSS 4.x** - Utility-first CSS framework
- **Radix UI** - Headless UI components
- **shadcn/ui** - Pre-built component library
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

### State Management & Forms
- **React Hook Form** - Form handling
- **Zod 4.x** - Schema validation
- **Sonner** - Toast notifications

### Blockchain Simulation
- **Custom Blockchain Service** - Mock blockchain operations
- **Custom IPFS Service** - Simulated decentralized storage

## 🏗️ Project Architecture

```
┌─────────────────────────────────────────────────┐
│                   Frontend UI                    │
│          (Next.js + React + TypeScript)         │
└─────────────────┬───────────────────────────────┘
                  │
         ┌────────┴────────┐
         │                 │
┌────────▼────────┐ ┌─────▼──────────┐
│ Blockchain      │ │ IPFS Service   │
│ Service         │ │ (Mock)         │
│ (Mock)          │ │                │
│                 │ │ - Upload       │
│ - Wallet        │ │ - Retrieve     │
│ - Transactions  │ │ - Storage      │
│ - Tasks CRUD    │ └────────────────┘
└─────────────────┘
```

## 💻 Installation

### Prerequisites
- Node.js 20.x or higher
- npm, yarn, pnpm, or bun package manager

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/Vinitharameshchand/Todo-Dapp.git
   cd Todo-Dapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

### Getting Started

1. **Connect Wallet**
   - Click the "Connect Wallet" button in the header
   - A mock wallet address will be generated
   - Network status and balance will be displayed

2. **Create a Task**
   - Click the "New Task" button
   - Enter a title and description
   - Click "Create Task" to submit the transaction
   - Wait for the transaction to confirm (~1 second)

3. **Manage Tasks**
   - ✅ **Complete** - Click the checkbox to mark as complete
   - ✏️ **Edit** - Click the edit icon to modify task details
   - 🗑️ **Delete** - Click the trash icon to remove the task

4. **View Blockchain Data**
   - Each task shows its transaction hash
   - Block number where it was recorded
   - Creation timestamp
   - IPFS hash for content storage

## 📁 Project Structure

```
Todo-Dapp/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with theme provider
│   │   ├── page.tsx             # Main home page
│   │   ├── globals.css          # Global styles
│   │   └── global-error.tsx     # Error boundary
│   │
│   ├── components/
│   │   ├── WalletConnect.tsx    # Wallet connection component
│   │   ├── TaskList.tsx         # Task management interface
│   │   ├── ErrorReporter.tsx    # Error handling component
│   │   └── ui/                  # shadcn/ui components
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── dialog.tsx
│   │       ├── input.tsx
│   │       └── ... (50+ components)
│   │
│   ├── lib/
│   │   ├── blockchain.ts        # Mock blockchain service (400+ lines)
│   │   ├── ipfs.ts              # Mock IPFS service (180+ lines)
│   │   └── utils.ts             # Utility functions
│   │
│   └── types/
│       └── task.ts              # TypeScript interfaces
│
├── public/                      # Static assets
├── package.json                 # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── next.config.ts              # Next.js configuration
└── README.md                   # This file
```

## 🔍 How It Works

### Blockchain Service (`src/lib/blockchain.ts`)

The blockchain service simulates a real blockchain with the following features:

1. **Wallet Management**
   - `connect()` - Generates a mock Ethereum-style address
   - `disconnect()` - Clears connection state
   - `getStatus()` - Returns network information

2. **Task Operations**
   - `createTask()` - Creates new task with transaction
   - `updateTask()` - Updates existing task
   - `deleteTask()` - Removes task
   - `getTasks()` - Retrieves all tasks for current user
   - `getTask()` - Retrieves single task by ID

3. **Transaction Simulation**
   - Generates unique transaction hashes (0x + 64 hex chars)
   - Increments block height with each transaction
   - Simulates network delays (200-1000ms)
   - Tracks transaction counter

### IPFS Service (`src/lib/ipfs.ts`)

The IPFS service simulates decentralized storage:

1. **Storage Operations**
   - `upload()` - Stores content and returns hash (Qm + 44 chars)
   - `retrieve()` - Fetches content by hash
   - `exists()` - Checks if hash exists

2. **Features**
   - Content-addressable storage (hash → content mapping)
   - Simulated network delays
   - Error handling for missing content

### Data Flow

```
User Action → Component → Blockchain Service → IPFS Service
                ↓              ↓                  ↓
           UI Update ← Transaction Hash ← Content Hash
```

## 🧩 Components

### Main Components

1. **`WalletConnect.tsx`**
   - Handles wallet connection/disconnection
   - Displays network status
   - Shows wallet address and balance

2. **`TaskList.tsx`**
   - Manages task CRUD operations
   - Handles task state (loading, processing)
   - Renders task cards with animations
   - Provides dialogs for create/edit

3. **`page.tsx`** (Home)
   - Main application layout
   - Animated background effects
   - Status cards for network info
   - Conditional rendering based on wallet state

### UI Components (shadcn/ui)

The project includes 50+ pre-built components:
- Forms: Button, Input, Textarea, Checkbox, Select
- Overlays: Dialog, Sheet, Popover, Tooltip
- Layout: Card, Separator, Tabs, Accordion
- Feedback: Toast, Alert, Badge, Progress
- Data: Table, Calendar, Chart

## 🎮 Smart Contract Simulation

While this is a mock implementation, it accurately simulates blockchain concepts:

### Transaction Lifecycle
```typescript
1. User initiates action (create/update/delete task)
2. Blockchain service validates wallet connection
3. Content uploaded to IPFS → receives hash
4. Transaction hash generated
5. Block height incremented
6. Task stored with blockchain metadata
7. Transaction receipt returned
8. UI updated with confirmation
```

### Data Structure
```typescript
interface Task {
  id: string;                    // Unique task identifier
  title: string;                 // Task title
  description: string;           // Task description
  completed: boolean;            // Completion status
  createdAt: number;            // Timestamp
  updatedAt: number;            // Last update timestamp
  ipfsHash: string;             // IPFS content hash
  transactionHash: string;      // Blockchain transaction hash
  blockNumber: number;          // Block where recorded
  owner: string;                // Wallet address of creator
}
```

## 📦 IPFS Integration

### Why IPFS?

- **Decentralized Storage** - No single point of failure
- **Content Addressing** - Same content = same hash
- **Cost Efficiency** - Store large data off-chain
- **Immutability** - Content cannot be altered

### Implementation

```typescript
// Upload content
const ipfsHash = await ipfsService.upload({
  title: "My Task",
  description: "Task details",
  timestamp: Date.now()
});

// Retrieve content
const content = await ipfsService.retrieve(ipfsHash);
```

## 🎨 UI/UX Highlights

### Design System
- **Color Scheme** - Violet/Fuchsia gradient theme
- **Typography** - Modern, readable fonts
- **Spacing** - Consistent 8px grid system
- **Animations** - Subtle, purposeful motion

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Flexible grid layouts
- Touch-friendly controls

### Accessibility
- Keyboard navigation support
- ARIA labels
- Focus indicators
- Color contrast compliance

## 🚀 Build & Deploy

### Production Build
```bash
npm run build
npm start
```

### Deployment Options

1. **Vercel** (Recommended)
   ```bash
   vercel deploy
   ```

2. **Netlify**
   - Connect GitHub repository
   - Set build command: `npm run build`
   - Set publish directory: `.next`

3. **Docker**
   ```dockerfile
   FROM node:20-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   RUN npm run build
   CMD ["npm", "start"]
   ```

## 🔧 Development Scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] Real Web3 wallet integration (MetaMask, WalletConnect)
- [ ] Actual blockchain deployment (Ethereum, Polygon)
- [ ] Real IPFS integration (Pinata, Infura)
- [ ] Smart contract development
- [ ] Task categories and tags
- [ ] Task sharing and collaboration
- [ ] Search and filter functionality
- [ ] Dark/Light theme toggle
- [ ] Export tasks to JSON/CSV
- [ ] Task notifications

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Vinitha Ramesh Chand**
- GitHub: [@Vinitharameshchand](https://github.com/Vinitharameshchand)
- Project: [Todo-Dapp](https://github.com/Vinitharameshchand/Todo-Dapp)

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- shadcn for the beautiful UI components
- Radix UI for accessible primitives
- Framer Motion for smooth animations
- The entire Web3 community for inspiration

---

<div align="center">

**⭐ Star this repository if you find it helpful! ⭐**

Made with ❤️ and ⚡ by Vinitha

</div>
