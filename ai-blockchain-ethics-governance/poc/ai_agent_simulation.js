require("dotenv").config();
const { ethers } = require("ethers");

const CONTRACT_ABI = [
  "function raiseAlert(string alertDetails) external",
];

const rpcUrl = process.env.NETWORK_URL || "http://127.0.0.1:8545";
const contractAddress = process.env.DEPLOYED_CONTRACT_ADDRESS;
const aiAgentPrivateKey = process.env.AI_AGENT_PRIVATE_KEY;

async function simulateAI() {
  if (!contractAddress || !aiAgentPrivateKey) {
    console.error("Please set DEPLOYED_CONTRACT_ADDRESS and AI_AGENT_PRIVATE_KEY in .env");
    process.exit(1);
  }

  const provider = new ethers.providers.JsonRpcProvider(rpcUrl);
  const aiWallet = new ethers.Wallet(aiAgentPrivateKey, provider);
  const contract = new ethers.Contract(contractAddress, CONTRACT_ABI, aiWallet);

  // Simulated real-time data stream
  const dataStream = [
    { transactionId: 1, amount: 100, location: "NY", flagged: false },
    { transactionId: 2, amount: 10000, location: "Remote", flagged: true }, // Fraud suspected
    { transactionId: 3, amount: 50, location: "NY", flagged: false },
  ];

  for (const data of dataStream) {
    console.log(`Processing data: ${JSON.stringify(data)}`);

    // Simple AI logic: raise alert if flagged true
    if (data.flagged) {
      console.log("Fraud detected! Raising alert on blockchain...");
      try {
        const tx = await contract.raiseAlert(`Fraud detected in transaction ${data.transactionId}`);
        await tx.wait();
        console.log(`Alert raised for transaction ${data.transactionId}. Tx hash: ${tx.hash}`);
      } catch (error) {
        console.error("Failed to raise alert:", error);
      }
    }
  }
}

simulateAI();