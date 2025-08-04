# MetaMask Integration for Irys Testnet

This game now includes MetaMask integration to connect to the Irys testnet blockchain.

## Features

- 🦊 **MetaMask Integration**: Connect your MetaMask wallet directly
- 🌐 **Irys Testnet Support**: Configured to connect to Irys testnet (Chain ID: 1337)
- 🔄 **Automatic Network Switching**: Automatically adds Irys testnet to MetaMask if not present
- 🔄 **Real-time Status**: Shows connection status and wallet address
- ⚡ **Smart Contract Ready**: Includes helper functions for interacting with Irys smart contracts

## How to Use

1. **Install MetaMask**: Make sure you have the MetaMask browser extension installed
2. **Connect Wallet**: Click the "🦊 Connect MetaMask" button on the main menu
3. **Approve Connection**: Approve the connection in MetaMask
4. **Network Setup**: MetaMask will automatically add Irys testnet if not already configured
5. **Verify Network**: Ensure you're connected to Irys testnet (Chain ID: 1337)

## Technical Details

### Configuration
- **RPC URL**: `https://rpc.testnet.irys.xyz`
- **Chain ID**: `1337` (0x539 in hex)
- **Network**: Irys Testnet

### Dependencies
- `ethers@5.7.2`: Ethereum library for blockchain interactions

### Key Functions

#### `connectMetaMask()`
Connects to MetaMask and configures for Irys testnet:
```javascript
await game.connectMetaMask();
```

#### `disconnectWallet()`
Disconnects from MetaMask:
```javascript
game.disconnectWallet();
```

#### `interactWithIrysContract()`
Interact with Irys smart contracts:
```javascript
const receipt = await game.interactWithIrysContract(
    contractAddress, 
    abi, 
    'functionName', 
    ...args
);
```

#### `getWalletAddress()`
Get the full wallet address:
```javascript
const address = game.getWalletAddress();
```

#### `getShortWalletAddress()`
Get the shortened wallet address for display:
```javascript
const shortAddress = game.getShortWalletAddress();
```

## Event Listeners

The integration includes automatic event listeners for:
- **Account Changes**: Updates UI when MetaMask account changes
- **Chain Changes**: Warns if user switches to wrong network
- **Disconnect**: Handles MetaMask disconnection

## Supabase Integration

The game automatically submits wallet addresses to Supabase:
- **On Connection**: Wallet address is stored and submitted to `wallets` table
- **On Score Submission**: Wallet address is included with leaderboard entries
- **Data Stored**: Full wallet address, connection timestamp, and game session flag

## Troubleshooting

### Common Issues

1. **"MetaMask not found"**: 
   - Install the MetaMask browser extension
   - Make sure it's enabled for your browser

2. **"Please switch to Irys testnet"**:
   - The game will automatically add Irys testnet to MetaMask
   - Approve the network addition when prompted

3. **"No accounts found"**:
   - Make sure you have accounts in MetaMask
   - Unlock MetaMask if it's locked

### Testing

To test the integration:
1. Open the game in a browser with MetaMask installed
2. Click "🦊 Connect MetaMask"
3. Approve the connection in MetaMask
4. Verify connection status shows your address
5. Check browser console for connection logs

## Future Enhancements

- [ ] Add transaction signing for game actions
- [ ] Integrate with Irys data uploads
- [ ] Add NFT minting for high scores
- [ ] Implement on-chain leaderboard
- [ ] Add gas estimation and transaction status

## Security Notes

- Never share private keys or seed phrases
- Always verify transaction details before signing
- Use testnet for development and testing
- Implement proper error handling for production use 