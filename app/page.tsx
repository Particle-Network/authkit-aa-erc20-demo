/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useConnect, useEthereum } from "@particle-network/authkit";
import { SmartAccount } from "@particle-network/aa";
import { base } from "@particle-network/authkit/chains";
import { parseEther } from "viem";
import { useState, useEffect, useMemo } from "react";
import { Header } from "./components/Header";
import { ConnectionStatus } from "./components/ConnectionStatus";
import { LoginCard } from "./components/LoginCard";
import { SmartAccountAddress } from "./components/SmartAccountAddress";
import { InstructionsCard } from "./components/InstructionsCard";
import { TransactionForm } from "./components/TransactionForm";
import { initScrollbarStyles } from "./styles/scrollbar";

// Initialize custom scrollbar styles
initScrollbarStyles();

export default function Home() {
  const { connect, disconnect, connected } = useConnect();
  const { provider } = useEthereum();
  const [smartAccountAddress, setSmartAccountAddress] = useState("");
  const [recipientAddress, setRecipientAddress] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [transactionHash, setTransactionHash] = useState<string | null>(null);
  const [availableTokens, setAvailableTokens] = useState<any[]>([]);
  const [selectedTokenIndex, setSelectedTokenIndex] = useState<number | null>(
    null
  );
  const [isLoadingTokens, setIsLoadingTokens] = useState(false);

  // Memoize smartAccount to prevent recreation on every render
  const smartAccount = useMemo(
    () =>
      new SmartAccount(provider, {
        projectId: process.env.NEXT_PUBLIC_PROJECT_ID!,
        clientKey: process.env.NEXT_PUBLIC_CLIENT_KEY!,
        appId: process.env.NEXT_PUBLIC_APP_ID!,
        aaOptions: {
          accountContracts: {
            BICONOMY: [
              {
                version: "2.0.0",
                chainIds: [base.id],
              },
            ],
          },
        },
      }),
    [provider]
  );

  // Handle user login
  const handleLogin = async () => {
    if (!connected) {
      await connect({});
    }
  };

  // Handle user logout
  const handleDisconnect = async () => {
    if (connected) {
      await disconnect();
    }
  };

  useEffect(() => {
    const fetchAddress = async () => {
      const address = await smartAccount.getAddress();
      console.log("Address: ", address);
      setSmartAccountAddress(address);
    };
    fetchAddress();
  }, [smartAccount]);

  // Fetch available tokens when recipient address changes
  useEffect(() => {
    const fetchTokenQuotes = async () => {
      if (!recipientAddress || recipientAddress.length < 42) {
        setAvailableTokens([]);
        setSelectedTokenIndex(null);
        setIsLoadingTokens(false);
        return;
      }

      setIsLoadingTokens(true);
      try {
        const tx = {
          to: recipientAddress,
          value: parseEther("0.00000001").toString(),
          data: "0x",
        };

        const feeQuotesResult = await smartAccount?.getFeeQuotes(tx);
        const tokenFeeQuotes = feeQuotesResult?.tokenPaymaster?.feeQuotes || [];

        console.log("Available token quotes:", tokenFeeQuotes);
        setAvailableTokens(tokenFeeQuotes);
        setSelectedTokenIndex(null);
      } catch (error) {
        console.error("Failed to fetch token quotes:", error);
        setAvailableTokens([]);
      } finally {
        setIsLoadingTokens(false);
      }
    };

    // Debounce the fetch to avoid too many requests
    const timeoutId = setTimeout(() => {
      fetchTokenQuotes();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [recipientAddress, smartAccount]);

  // Execute transaction with ERC-20 token payment
  const executeTxWithToken = async () => {
    if (selectedTokenIndex === null) {
      alert("Please select a token to pay gas fees");
      return;
    }

    setIsSending(true);
    setTransactionHash(null);
    try {
      const tx = {
        to: recipientAddress,
        value: parseEther("0.00000001").toString(),
        data: "0x",
      };

      // Fetch fee quotes
      const feeQuotesResult = await smartAccount?.getFeeQuotes(tx);
      const selectedFeeQuote =
        feeQuotesResult?.tokenPaymaster?.feeQuotes[selectedTokenIndex];

      if (!selectedFeeQuote) {
        throw new Error("Selected fee quote not found");
      }

      console.log("Using token:", (selectedFeeQuote as any).tokenInfo?.symbol);
      console.log("Fee quote:", selectedFeeQuote);

      // Build UserOp with the selected token fee quote
      const { userOp, userOpHash } = await smartAccount.buildUserOperation({
        tx,
        feeQuote: selectedFeeQuote,
        tokenPaymasterAddress:
          feeQuotesResult?.tokenPaymaster?.tokenPaymasterAddress,
      });

      console.log("UserOp built:", { userOp, userOpHash });

      // Send user operation
      const txHash = await smartAccount?.sendUserOperation({
        userOp,
        userOpHash,
      });

      setTransactionHash(txHash || null);
      console.log("Transaction sent:", txHash);
    } catch (error) {
      console.error("Transaction failed:", error);
      alert(`Transaction failed: ${error}`);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 p-8">
      <div className="max-w-6xl w-full">
        <Header />
        <ConnectionStatus connected={connected} />

        {!connected ? (
          <LoginCard onLogin={handleLogin} />
        ) : (
          <div className="w-full">
            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              {/* Left Column - Info */}
              <div className="lg:col-span-1 space-y-6">
                <SmartAccountAddress address={smartAccountAddress} />
                <InstructionsCard />
              </div>

              {/* Right Column - Transaction Form */}
              <div className="lg:col-span-2">
                <TransactionForm
                  recipientAddress={recipientAddress}
                  onRecipientChange={setRecipientAddress}
                  availableTokens={availableTokens}
                  selectedTokenIndex={selectedTokenIndex}
                  onSelectToken={setSelectedTokenIndex}
                  isSending={isSending}
                  isLoadingTokens={isLoadingTokens}
                  onSend={executeTxWithToken}
                  transactionHash={transactionHash}
                />
              </div>
            </div>

            {/* Logout Button */}
            <div className="text-center">
              <button
                className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-300"
                onClick={handleDisconnect}
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
