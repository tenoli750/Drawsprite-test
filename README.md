# 🎨 Drawing Board NFT Creator

A beautiful and modern drawing board application that allows users to create digital artwork and mint it as an NFT on the Irys network (Arweave).

## ✨ Features

- **Interactive Drawing Canvas**: Smooth drawing experience with customizable brush size and colors
- **Mobile Support**: Touch-enabled drawing for tablets and mobile devices
- **Modern UI**: Beautiful gradient design with responsive layout
- **MetaMask Integration**: Connect your wallet to mint NFTs
- **Irys Testnet Support**: Configured for Irys testnet v1 (Chain ID: 1270)
- **Smart Contract NFT Minting**: Mint NFTs using the provided smart contract (0xCEe9ef0CDbfFB48Ec60c8d78001CDaF94FCF1140)
- **Irys Storage**: Store images and metadata on Irys network using IRYS tokens
- **Download Functionality**: Save your artwork locally as PNG
- **Real-time Status Updates**: Clear feedback during the minting process
- **Wallet Status Display**: Shows connection status and wallet address

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- MetaMask browser extension installed
- Internet connection for NFT minting

### Installation

#### Option 1: Direct File Opening (Simple)
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start drawing and minting NFTs!

#### Option 2: Local Server (Recommended)
1. Clone or download this repository
2. Open terminal/command prompt in the project directory
3. Run one of the following commands:

**Windows:**
```bash
# Option A: Using the batch file
start_server.bat

# Option B: Using Python directly
python server.py
```

**Mac/Linux:**
```bash
# Option A: Using the shell script
chmod +x start_server.sh
./start_server.sh

# Option B: Using Python directly
python3 server.py
```

4. The server will start at `http://localhost:8000`
5. Your browser will open automatically
6. Start drawing and minting NFTs!

### Usage

1. **Connect Wallet**: Click "🦊 Connect MetaMask" to connect your wallet
2. **Add Network**: Use the 🌐 button to add Irys testnet to MetaMask
3. **Drawing**: Use your mouse or touch to draw on the canvas
4. **Customize**: Adjust brush size and color using the toolbar
5. **Clear**: Use the "Clear Canvas" button to start over
6. **Download**: Save your artwork locally as a PNG file
7. **Mint NFT**: Click "Save as NFT" to permanently store your artwork on Irys

## 🛠️ Technical Details

### Files Structure

```
├── index.html          # Main HTML file
├── styles.css          # Modern CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

### Key Technologies

- **HTML5 Canvas**: For drawing functionality
- **Irys SDK**: For proper NFT minting and storage
- **Ethers.js**: For wallet integration
- **MetaMask**: For wallet connection
- **Irys Network**: For permanent NFT storage using IRYS tokens
- **CSS3**: Modern styling with gradients and animations

### NFT Minting Process

1. **Wallet Connection**: Connect MetaMask wallet to sign transactions
2. **Image Upload**: Your drawing is converted to PNG and uploaded to Irys network
3. **Metadata Creation**: NFT metadata is generated and stored on Irys
4. **Smart Contract Minting**: NFT is minted on the provided smart contract
5. **Token Assignment**: NFT is assigned to your wallet address
6. **Access**: Your NFT is accessible via the smart contract and Irys gateway

### Smart Contract Details

- **Contract Address**: `0xc50Ae349164d8b3286d92b39909401a446c85f62`
- **Network**: Irys Testnet v1 (Chain ID: 1270)
- **Standard**: ERC-721
- **Function**: `mint(address to, string memory tokenURI)`

## 🔧 Customization

### Changing Canvas Size

Edit the canvas dimensions in `index.html`:

```html
<canvas id="drawingCanvas" width="800" height="600"></canvas>
```

### Modifying NFT Metadata

Update the metadata structure in `script.js`:

```javascript
const metadata = {
    name: "User Drawing NFT",
    description: "A unique drawing minted on Irys",
    image: `https://gateway.irys.xyz/${imageId}`,
    attributes: [
        { trait_type: "Type", value: "User Drawing" },
        { trait_type: "Created", value: new Date().toISOString() },
        { trait_type: "Platform", value: "Irys Drawing Board" }
    ]
};
```

### Styling Changes

Modify `styles.css` to customize the appearance:

- Change the gradient background in the `body` selector
- Adjust button colors in `.btn-primary` and `.btn-secondary`
- Modify canvas border and shadow properties

## 🌐 Irys Integration

This application uses Irys for permanent storage:

- **Network**: Arweave (permanent, decentralized storage)
- **Gateway**: `https://gateway.irys.xyz/`
- **Node**: `https://node1.irys.xyz/tx`

### NFT Structure

Each minted NFT includes:
- **Image**: Your drawing as a PNG file
- **Metadata**: JSON with name, description, and attributes
- **Permanent URL**: Accessible via Irys gateway

## 📱 Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers (touch support)

## 🔒 Privacy & Security

- All drawing is done locally in your browser
- Images are only uploaded when you choose to mint an NFT
- No personal data is collected or stored
- Irys provides permanent, decentralized storage

## 🐛 Troubleshooting

### Common Issues

1. **Drawing not working**: Ensure JavaScript is enabled
2. **NFT minting fails**: Check your internet connection
3. **Touch not working**: Try refreshing the page on mobile devices

### Error Messages

- **"Upload failed"**: Network connectivity issue
- **"Metadata upload failed"**: Irys service temporarily unavailable
- **Canvas errors**: Browser compatibility issue

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📞 Support

For technical support or questions about Irys integration, please refer to the [Irys documentation](https://docs.irys.xyz/).

---

**Happy Drawing and NFT Minting! 🎨✨** 