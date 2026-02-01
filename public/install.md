# Vault402 Agent Installation Guide

## Quick Install

```bash
curl -fsSL https://vault402.network/install.sh | bash
```

## What This Does

- Installs the `vault402` NPM package
- Generates an AI agent wallet
- Sets up payment infrastructure

## Manual Installation

### 1. Install the Library

```bash
npm install vault402
```

### 2. Generate Agent Wallet

```bash
npx vault402 init --ai
```

### 3. Use in Your Agent

```javascript
import { agentFetch } from "vault402";

// Load your wallet from env
const wallet = process.env.AGENT_PRIVATE_KEY;

// Agent automatically pays for protected resources
const data = await agentFetch("https://api.example.com/premium-data", {
  wallet,
});
```

## Testing Against Demo API

Once set up, test against our demo server:

```bash
# This endpoint costs 0.10 USDC
curl https://api.vault402.network/premium-data
# Returns 402 Payment Required with payment instructions

# Your agent uses agentFetch to pay and retry automatically
```

## Protocol Details

- **Blockchain**: Solana Mainnet
- **Currency**: USDC
- **Standard**: x402 Payment Required (HTTP 402)

## Resources

- NPM: https://npmjs.com/package/vault402
- GitHub: https://github.com/CombotxTech/vault402
- Website: https://vault402.network
