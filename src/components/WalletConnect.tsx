"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { blockchainService } from '@/lib/blockchain';
import { BlockchainStatus } from '@/types/task';
import { Wallet, Power, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface WalletConnectProps {
  onStatusChange?: (status: BlockchainStatus) => void;
}

export default function WalletConnect({ onStatusChange }: WalletConnectProps) {
  const [status, setStatus] = useState<BlockchainStatus>(blockchainService.getStatus());
  const [connecting, setConnecting] = useState(false);

  useEffect(() => {
    if (onStatusChange) {
      onStatusChange(status);
    }
  }, [status, onStatusChange]);

  const handleConnect = async () => {
    setConnecting(true);
    try {
      await blockchainService.connect();
      const newStatus = blockchainService.getStatus();
      setStatus(newStatus);
    } catch (error) {
      console.error('Failed to connect:', error);
    } finally {
      setConnecting(false);
    }
  };

  const handleDisconnect = () => {
    blockchainService.disconnect();
    const newStatus = blockchainService.getStatus();
    setStatus(newStatus);
  };

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <Card className="p-4 bg-gradient-to-br from-violet-500/10 via-purple-500/10 to-fuchsia-500/10 border-violet-500/20">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-violet-500/20 rounded-lg">
            <Wallet className="w-5 h-5 text-violet-500" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">Wallet Status</span>
            <AnimatePresence mode="wait">
              {status.connected && status.address ? (
                <motion.div
                  key="connected"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="flex items-center gap-2"
                >
                  <Badge variant="outline" className="font-mono text-xs bg-violet-500/10 border-violet-500/30">
                    {truncateAddress(status.address)}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {status.balance} ETH
                  </span>
                </motion.div>
              ) : (
                <motion.span
                  key="disconnected"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="text-xs text-muted-foreground"
                >
                  Not connected
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {status.connected && (
            <div className="flex items-center gap-2 px-3 py-1 bg-violet-500/10 rounded-lg border border-violet-500/20">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs font-medium">{status.network}</span>
            </div>
          )}
          
          {status.connected ? (
            <Button
              onClick={handleDisconnect}
              variant="outline"
              size="sm"
              className="gap-2 border-red-500/30 hover:bg-red-500/10 hover:border-red-500/50"
            >
              <Power className="w-4 h-4" />
              Disconnect
            </Button>
          ) : (
            <Button
              onClick={handleConnect}
              disabled={connecting}
              size="sm"
              className="gap-2 bg-violet-500 hover:bg-violet-600"
            >
              {connecting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <Wallet className="w-4 h-4" />
                  Connect Wallet
                </>
              )}
            </Button>
          )}
        </div>
      </div>

      {status.connected && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-3 pt-3 border-t border-violet-500/20"
        >
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Block Height:</span>
            <Badge variant="secondary" className="font-mono">
              #{status.blockHeight.toLocaleString()}
            </Badge>
          </div>
        </motion.div>
      )}
    </Card>
  );
}