"use client";

import { useState } from 'react';
import WalletConnect from '@/components/WalletConnect';
import TaskList from '@/components/TaskList';
import { BlockchainStatus } from '@/types/task';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Boxes, Database, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { Toaster } from '@/components/ui/sonner';

export default function Home() {
  const [status, setStatus] = useState<BlockchainStatus | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-violet-950 to-slate-950 overflow-hidden">
      <Toaster position="top-right" />
      
      {/* Animated background effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-violet-500/20 bg-slate-950/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3"
              >
                <div className="p-2 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg">
                  <Boxes className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">Blockchain Notes</h1>
                  <p className="text-sm text-violet-300">Decentralized Task Management</p>
                </div>
              </motion.div>

              <div className="flex items-center gap-4">
                <Card className="px-4 py-2 bg-violet-500/10 border-violet-500/30">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm font-medium text-white">IPFS Enabled</span>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-5xl mx-auto space-y-6">
            {/* Wallet Connection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <WalletConnect onStatusChange={setStatus} />
            </motion.div>

            {/* Stats Cards */}
            {status?.connected && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                <Card className="p-4 bg-gradient-to-br from-violet-500/10 to-purple-500/10 border-violet-500/20">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-violet-500/20 rounded-lg">
                      <Database className="w-5 h-5 text-violet-400" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Network</p>
                      <p className="text-lg font-bold text-white">{status.network}</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-fuchsia-500/10 to-pink-500/10 border-fuchsia-500/20">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-fuchsia-500/20 rounded-lg">
                      <Boxes className="w-5 h-5 text-fuchsia-400" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Block Height</p>
                      <p className="text-lg font-bold font-mono text-white">
                        #{status.blockHeight.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/20">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-cyan-500/20 rounded-lg">
                      <Zap className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Balance</p>
                      <p className="text-lg font-bold font-mono text-white">{status.balance} ETH</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Task List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-900/50 backdrop-blur-sm rounded-lg border border-violet-500/20 p-6"
            >
              {status?.connected ? (
                <TaskList />
              ) : (
                <div className="text-center py-12">
                  <div className="flex flex-col items-center gap-4">
                    <div className="p-4 bg-violet-500/10 rounded-full">
                      <Boxes className="w-12 h-12 text-violet-500" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-white mb-2">
                        Connect Your Wallet
                      </h2>
                      <p className="text-muted-foreground max-w-md">
                        Connect your wallet to start creating and managing tasks on the blockchain
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Info Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center justify-center gap-2 text-sm text-muted-foreground pb-8"
            >
              <Badge variant="outline" className="bg-violet-500/10 border-violet-500/30">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                Smart Contracts Active
              </Badge>
              <Badge variant="outline" className="bg-fuchsia-500/10 border-fuchsia-500/30">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                IPFS Storage Ready
              </Badge>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}