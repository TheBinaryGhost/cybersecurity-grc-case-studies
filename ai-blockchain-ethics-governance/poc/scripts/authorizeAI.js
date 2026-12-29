require("dotenv").config();
const { ethers } = require("ethers");

const CONTRACT_ABI = [
  "function authorizeAI(address aiAgent) external",
];
const contractAddress = process.env.DEPLOYED_CONTRACT_ADDRESS;
const ownerPrivateKey = process.env.OWNER_PRIVATE_KEY;
const aiAgentAddress = process.env.AI_AGENT_ADDRESS;
const rpcUrl = process.env.NETWORK_URL || "http://127.0.0.1:8545";

async function authorizeAI() {
  if (!contractAddress || !ownerPrivateKey || !aiAgentAddress) {
    console.error("Please set DEPLOYED_CONTRACT_ADDRESS, OWNER_PRIVATE_KEY, and AI_AGENT_ADDRESS in .env");
    process.exit(1);
  }

  const provider = new ethers.providers.JsonRpcProvider(rpcUrl);
  const ownerWallet = new ethers.Wallet(ownerPrivateKey, provider);
  const contract = new ethers.Contract(contractAddress, CONTRACT_ABI, ownerWallet);

  try {
    console.log(`Authorizing AI agent ${aiAgentAddress}...`);
    const tx = await contract.authorizeAI(aiAgentAddress);
    await tx.wait();
    console.log("AI agent authorized successfully.");
  } catch (error) {
    console.error("Failed to authorize AI agent:", error);
  }
}

authorizeAI();