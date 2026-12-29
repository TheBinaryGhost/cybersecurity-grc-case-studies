// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract FraudAlert {
    address public owner;
    mapping(address => bool) public authorizedAI;

    event FraudAlertRaised(address indexed reporter, string alertDetails, uint256 timestamp);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can execute");
        _;
    }

    modifier onlyAuthorizedAI() {
        require(authorizedAI[msg.sender], "Not an authorized AI agent");
        _;
    }

    constructor() {
        owner = msg.sender;
        authorizedAI[owner] = true; // Owner is authorized by default
    }

    function authorizeAI(address aiAgent) external onlyOwner {
        authorizedAI[aiAgent] = true;
    }

    function revokeAI(address aiAgent) external onlyOwner {
        authorizedAI[aiAgent] = false;
    }

    function raiseAlert(string calldata alertDetails) external onlyAuthorizedAI {
        emit FraudAlertRaised(msg.sender, alertDetails, block.timestamp);
    }
}