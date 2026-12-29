const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const FraudAlert = await hre.ethers.getContractFactory("FraudAlert");
  const contract = await FraudAlert.deploy();

  await contract.deployed();

  console.log("FraudAlert deployed to:", contract.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });