# Wallet Integration Layout & Network Configuration

## Current Implementation Status
**Date:** July 2025  
**Game:** Number Puzzle Game  
**Network:** Irys Testnet v1

---

## 🎮 Game Layout Structure

### **UI Elements Position**

#### **Top Left Corner**
- **Add Network Button** 🌐
  - Position: `top: 20px; left: 20px;`
  - Style: Circular green button with blur effect
  - Function: Adds Irys Testnet v1 to MetaMask
  - Z-index: 1000

#### **Top Right Corner**
- **Instructions Button** ℹ️
  - Position: `top: 20px; right: 20px;`
  - Function: Shows game instructions
  - Hover effect with dropdown

#### **Top Right (Below Instructions)**
- **Leaderboard Button** 🏆
  - Position: `top: 70px; right: 20px;`
  - Function: Shows leaderboard popup
  - Z-index: 1001

#### **Top Left (Below Add Network)**
- **Mute Button** 🔊
  - Position: `top: 20px; left: 20px;` (original position)
  - Function: Toggle game audio
  - Z-index: 1000

#### **Bottom Center**
- **Wallet Connect Footer**
  - Position: Fixed bottom, centered
  - Background: `rgba(0,0,0,0.7)` with blur
  - Contains: Connect Wallet button + Status display
  - Z-index: 1002

---

## 🔗 Network Configuration

### **Irys Testnet v1 Settings**
```javascript
{
    chainId: '0x4F6', // 1270 in hex
    chainName: 'Irys Testnet v1',
    nativeCurrency: {
        name: 'IRYS',
        symbol: 'IRYS',
        decimals: 18
    },
    rpcUrls: ['https://testnet-rpc.irys.xyz/v1/execution-rpc'],
    blockExplorerUrls: ['https://testnet.irys.xyz']
}
```

### **Network Detection Logic**
```javascript
// Check if on correct network (Chain ID 1270)
if (network.chainId !== 1270) {
    // Attempt to switch to Irys testnet
    // If network doesn't exist, add it automatically
}
```

---

## 🎯 Wallet Integration Features

### **1. Add Network Button**
- **Location:** Top left corner
- **Function:** `addNetworkToMetaMask()`
- **Behavior:** 
  - Checks for MetaMask availability
  - Adds Irys Testnet v1 network
  - Provides user feedback
  - Handles errors gracefully

### **2. Connect Wallet Button**
- **Location:** Bottom center footer
- **Function:** `connectMetaMask()`
- **Behavior:**
  - Requests account access
  - Validates network connection
  - Updates UI status
  - Stores wallet provider and signer

### **3. Network Validation**
- **Automatic Network Switching:** Attempts to switch to correct network
- **Network Addition:** Automatically adds network if not present
- **Chain Change Detection:** Monitors for network changes
- **User Feedback:** Clear status messages

---

## 🎨 CSS Styling

### **Add Network Button**
```css
.add-network-button {
    position: fixed;
    top: 20px;
    left: 20px;
    z-index: 1000;
    background-color: rgba(16, 185, 129, 0.9);
    color: white;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    font-size: 1.2rem;
}

.add-network-button:hover {
    background-color: rgba(5, 150, 105, 0.9);
    transform: scale(1.1);
}
```

### **Wallet Footer**
```css
.wallet-footer-connect {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1002;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 18px 0;
    background: rgba(0,0,0,0.7);
    backdrop-filter: blur(6px);
}
```

---

## 🔧 JavaScript Functions

### **Core Wallet Functions**
1. `setupWalletConnection()` - Initialize wallet event listeners
2. `connectMetaMask()` - Connect to MetaMask wallet
3. `disconnectWallet()` - Disconnect wallet
4. `addNetworkToMetaMask()` - Add network to MetaMask
5. `getWalletAddress()` - Get full wallet address
6. `getShortWalletAddress()` - Get shortened address for display

### **Event Listeners**
- Account changes detection
- Chain/network changes monitoring
- Wallet connection status updates
- UI state management

---

## 📱 User Experience Flow

### **1. Initial State**
- Game shows "Connect Wallet to Play" message
- Add Network button visible in top left
- Connect Wallet button in bottom footer

### **2. Network Setup**
- User clicks 🌐 Add Network button
- MetaMask prompts to add Irys Testnet v1
- Success/error feedback provided

### **3. Wallet Connection**
- User clicks "🔗 Connect Wallet" button
- MetaMask requests account access
- Network validation occurs
- UI updates with wallet status

### **4. Game Ready State**
- "Press Space to Start" message appears
- Wallet address displayed
- Game becomes playable

---

## 🛠️ Technical Dependencies

### **External Libraries**
- `ethers@5.7.2` - Ethereum interactions
- `@walletconnect/ethereum-provider@2.9.1` - WalletConnect support

### **Browser Requirements**
- MetaMask extension installed
- Modern browser with Web3 support

---

## 🔒 Security Features

### **Error Handling**
- Graceful handling of MetaMask absence
- Network addition failure recovery
- User rejection handling
- Connection timeout management

### **Validation**
- Network chain ID verification
- Wallet address validation
- Connection status monitoring

---

## 📊 Current Status

✅ **Add Network Button** - Implemented and positioned  
✅ **Connect Wallet Button** - Implemented in footer  
✅ **Network Configuration** - Updated to Irys Testnet v1  
✅ **UI Layout** - All elements properly positioned  
✅ **Error Handling** - Comprehensive error management  
✅ **User Feedback** - Clear status messages  

---

## 🚀 Future Enhancements

- [ ] Transaction signing for game actions
- [ ] NFT minting for high scores
- [ ] On-chain leaderboard integration
- [ ] Gas estimation display
- [ ] Transaction status tracking
- [ ] Multi-wallet support

---

*This layout and configuration is saved as of July 2025 for the Number Puzzle Game wallet integration.* 