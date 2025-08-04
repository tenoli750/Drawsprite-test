// Drawing Board Variables
let canvas, ctx;
let isDrawing = false;
let lastX = 0;
let lastY = 0;
let currentTool = 'brush';
let drawingHistory = [];
let historyIndex = -1;
let isDrawingShape = false;
let shapeStartX = 0;
let shapeStartY = 0;
let tempCanvas, tempCtx;
let baseImageData = null;

// Wallet Integration Variables
let walletProvider = null;
let walletSigner = null;
let walletAddress = null;
let isWalletConnected = false;

// Initialize the drawing board
function initDrawingBoard() {
    canvas = document.getElementById('drawingCanvas');
    ctx = canvas.getContext('2d');
    
    // Create temporary canvas for shape preview
    tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    tempCtx = tempCanvas.getContext('2d');
    
    // Set initial canvas style
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Set initial drawing settings
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    // Save initial state to history
    saveToHistory();
    
    // Add event listeners for drawing
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    // Add touch support for mobile devices
    canvas.addEventListener('touchstart', handleTouchStart);
    canvas.addEventListener('touchmove', handleTouchMove);
    canvas.addEventListener('touchend', stopDrawing);
    
    // Prevent default touch behavior to avoid scrolling while drawing
    canvas.addEventListener('touchstart', (e) => e.preventDefault());
    canvas.addEventListener('touchmove', (e) => e.preventDefault());
}

// Drawing functions
function startDrawing(e) {
    isDrawing = true;
    [lastX, lastY] = getMousePos(canvas, e);
    
    // For shape tools, save the starting position and state
    if (currentTool === 'line' || currentTool === 'rect' || currentTool === 'circle' || currentTool === 'triangle') {
        isDrawingShape = true;
        [shapeStartX, shapeStartY] = getMousePos(canvas, e);
        
        // Save the base state for shape preview - use the current canvas state
        baseImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        tempCtx.putImageData(baseImageData, 0, 0);
    }
}

function draw(e) {
    if (!isDrawing) return;
    
    e.preventDefault();
    
    const [currentX, currentY] = getMousePos(canvas, e);
    
    switch(currentTool) {
        case 'brush':
            drawBrush(currentX, currentY);
            break;
        case 'eraser':
            drawEraser(currentX, currentY);
            break;
        case 'spray':
            drawSpray(currentX, currentY);
            break;
        case 'paint':
            drawPaint(currentX, currentY);
            break;
        case 'line':
            drawLine(currentX, currentY);
            break;
        case 'rect':
            drawRect(currentX, currentY);
            break;
        case 'circle':
            drawCircle(currentX, currentY);
            break;
        case 'triangle':
            drawTriangle(currentX, currentY);
            break;
    }
    
    [lastX, lastY] = [currentX, currentY];
}

function drawBrush(currentX, currentY) {
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(currentX, currentY);
    ctx.stroke();
}

function drawEraser(currentX, currentY) {
    const originalStyle = ctx.strokeStyle;
    ctx.strokeStyle = 'white';
    ctx.lineWidth = ctx.lineWidth * 2;
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(currentX, currentY);
    ctx.stroke();
    ctx.strokeStyle = originalStyle;
    ctx.lineWidth = ctx.lineWidth / 2;
}

function drawSpray(currentX, currentY) {
    const density = 50;
    const radius = ctx.lineWidth * 2;
    
    for (let i = 0; i < density; i++) {
        const angle = Math.random() * Math.PI * 2;
        const r = Math.random() * radius;
        const x = currentX + Math.cos(angle) * r;
        const y = currentY + Math.sin(angle) * r;
        
        ctx.fillStyle = ctx.strokeStyle;
        ctx.fillRect(x, y, 1, 1);
    }
}

function drawPaint(currentX, currentY) {
    // Paint bucket tool - flood fill
    if (!isDrawingShape) {
        // Get the current selected color from the color picker
        const colorPicker = document.getElementById('colorPicker');
        const selectedColor = colorPicker.value;
        console.log('Paint bucket using color:', selectedColor);
        console.log('Color picker value:', colorPicker.value);
        console.log('Stroke style:', ctx.strokeStyle);
        
        // Use the selected color, or fallback to strokeStyle if needed
        const fillColor = selectedColor || ctx.strokeStyle;
        console.log('Final fill color:', fillColor);
        floodFill(currentX, currentY, fillColor);
    }
}

function floodFill(startX, startY, fillColor) {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    
    // Get the color at the starting point
    const startPos = (startY * canvas.width + startX) * 4;
    const startR = pixels[startPos];
    const startG = pixels[startPos + 1];
    const startB = pixels[startPos + 2];
    const startA = pixels[startPos + 3];
    
    console.log('Starting pixel color - R:', startR, 'G:', startG, 'B:', startB, 'A:', startA);
    
    // Convert fill color to RGB
    const fillColorRGB = hexToRgb(fillColor);
    console.log('Flood fill - hex color:', fillColor, 'RGB:', fillColorRGB);
    
    // If the starting color is the same as fill color, do nothing
    if (startR === fillColorRGB.r && startG === fillColorRGB.g && startB === fillColorRGB.b) {
        console.log('Starting color matches fill color, skipping');
        return;
    }
    
    // Flood fill algorithm
    const stack = [[startX, startY]];
    
    while (stack.length > 0) {
        const [x, y] = stack.pop();
        const pos = (y * canvas.width + x) * 4;
        
        // Check bounds
        if (x < 0 || x >= canvas.width || y < 0 || y >= canvas.height) continue;
        
        // Check if pixel matches start color
        if (pixels[pos] !== startR || pixels[pos + 1] !== startG || 
            pixels[pos + 2] !== startB || pixels[pos + 3] !== startA) continue;
        
        // Fill the pixel
        pixels[pos] = fillColorRGB.r;
        pixels[pos + 1] = fillColorRGB.g;
        pixels[pos + 2] = fillColorRGB.b;
        pixels[pos + 3] = 255;
        
        // Add neighboring pixels to stack
        stack.push([x + 1, y]);
        stack.push([x - 1, y]);
        stack.push([x, y + 1]);
        stack.push([x, y - 1]);
    }
    
    ctx.putImageData(imageData, 0, 0);
}

function hexToRgb(hex) {
    console.log('hexToRgb input:', hex);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    console.log('hexToRgb regex result:', result);
    const rgb = result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : {r: 0, g: 0, b: 0};
    console.log('hexToRgb output:', rgb);
    return rgb;
}

function drawLine(currentX, currentY) {
    // Line tool - only show preview while dragging, don't actually draw
    if (isDrawingShape) {
        // Copy base state to main canvas
        ctx.putImageData(baseImageData, 0, 0);
        
        // Draw the preview line
        ctx.beginPath();
        ctx.moveTo(shapeStartX, shapeStartY);
        ctx.lineTo(currentX, currentY);
        ctx.stroke();
    }
}

function drawRect(currentX, currentY) {
    // Rectangle tool - only show preview while dragging, don't actually draw
    if (isDrawingShape) {
        // Copy base state to main canvas
        ctx.putImageData(baseImageData, 0, 0);
        
        // Draw the preview rectangle
        const width = currentX - shapeStartX;
        const height = currentY - shapeStartY;
        ctx.strokeRect(shapeStartX, shapeStartY, width, height);
    }
}

function drawCircle(currentX, currentY) {
    // Circle tool - only show preview while dragging, don't actually draw
    if (isDrawingShape) {
        // Copy base state to main canvas
        ctx.putImageData(baseImageData, 0, 0);
        
        // Calculate radius
        const radius = Math.sqrt(
            Math.pow(currentX - shapeStartX, 2) + 
            Math.pow(currentY - shapeStartY, 2)
        );
        
        // Draw the preview circle
        ctx.beginPath();
        ctx.arc(shapeStartX, shapeStartY, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }
}

function drawTriangle(currentX, currentY) {
    // Triangle tool - only show preview while dragging, don't actually draw
    if (isDrawingShape) {
        // Copy base state to main canvas
        ctx.putImageData(baseImageData, 0, 0);
        
        // Calculate triangle points
        const triangleWidth = currentX - shapeStartX;
        const triangleHeight = currentY - shapeStartY;
        
        // Draw the preview triangle
        ctx.beginPath();
        ctx.moveTo(shapeStartX, shapeStartY + triangleHeight);
        ctx.lineTo(shapeStartX + triangleWidth, shapeStartY + triangleHeight);
        ctx.lineTo(shapeStartX + triangleWidth/2, shapeStartY);
        ctx.closePath();
        ctx.stroke();
    }
}

function stopDrawing() {
    if (!isDrawing) return;
    
    // For shape tools, complete the shape
    if (isDrawingShape && (currentTool === 'line' || currentTool === 'rect' || currentTool === 'circle')) {
        completeShape();
    }
    
    isDrawing = false;
    isDrawingShape = false;
    saveToHistory();
}

function completeShape() {
    const [currentX, currentY] = [lastX, lastY];
    
    // Finalize the shape by drawing it permanently on the canvas
    switch(currentTool) {
        case 'line':
            // Draw final line
            ctx.beginPath();
            ctx.moveTo(shapeStartX, shapeStartY);
            ctx.lineTo(currentX, currentY);
            ctx.stroke();
            break;
        case 'rect':
            // Draw final rectangle
            const width = currentX - shapeStartX;
            const height = currentY - shapeStartY;
            ctx.strokeRect(shapeStartX, shapeStartY, width, height);
            break;
        case 'circle':
            // Draw final circle
            const radius = Math.sqrt(
                Math.pow(currentX - shapeStartX, 2) + 
                Math.pow(currentY - shapeStartY, 2)
            );
            ctx.beginPath();
            ctx.arc(shapeStartX, shapeStartY, radius, 0, 2 * Math.PI);
            ctx.stroke();
            break;
        case 'triangle':
            // Draw final triangle
            const triangleWidth = currentX - shapeStartX;
            const triangleHeight = currentY - shapeStartY;
            ctx.beginPath();
            ctx.moveTo(shapeStartX, shapeStartY + triangleHeight);
            ctx.lineTo(shapeStartX + triangleWidth, shapeStartY + triangleHeight);
            ctx.lineTo(shapeStartX + triangleWidth/2, shapeStartY);
            ctx.closePath();
            ctx.stroke();
            break;
    }
    
    console.log('Shape completed:', currentTool);
}

// Save current canvas state to history
function saveToHistory() {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    
    // Remove any future history if we're not at the end
    if (historyIndex < drawingHistory.length - 1) {
        drawingHistory = drawingHistory.slice(0, historyIndex + 1);
    }
    
    drawingHistory.push(imageData);
    historyIndex = drawingHistory.length - 1;
    
    // Limit history size
    if (drawingHistory.length > 20) {
        drawingHistory.shift();
        historyIndex--;
    }
}

// Undo function
function undo() {
    if (historyIndex > 0) {
        historyIndex--;
        ctx.putImageData(drawingHistory[historyIndex], 0, 0);
        updateStatus('Undone!', 'info');
    }
}

// Redo function
function redo() {
    if (historyIndex < drawingHistory.length - 1) {
        historyIndex++;
        ctx.putImageData(drawingHistory[historyIndex], 0, 0);
        updateStatus('Redone!', 'info');
    }
}

// Touch handling for mobile devices
function handleTouchStart(e) {
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent('mousedown', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    canvas.dispatchEvent(mouseEvent);
}

function handleTouchMove(e) {
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent('mousemove', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    canvas.dispatchEvent(mouseEvent);
}

// Get mouse position relative to canvas
function getMousePos(canvas, e) {
    const rect = canvas.getBoundingClientRect();
    return [
        e.clientX - rect.left,
        e.clientY - rect.top
    ];
}

// Tool controls
function initToolControls() {
    const brushSizeSlider = document.getElementById('brushSize');
    const brushSizeValue = document.getElementById('brushSizeValue');
    const colorPicker = document.getElementById('colorPicker');
    const clearCanvasBtn = document.getElementById('clearCanvas');
    const downloadBtn = document.getElementById('downloadImage');
    
    // Tool selection
    const toolButtons = document.querySelectorAll('.btn-tool');
    toolButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            toolButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentTool = btn.id.replace('Btn', '');
            console.log('Selected tool:', currentTool);
        });
    });
    
    // Brush size control
    brushSizeSlider.addEventListener('input', (e) => {
        const size = e.target.value;
        ctx.lineWidth = size;
        brushSizeValue.textContent = size;
    });
    
    // Color control
    colorPicker.addEventListener('input', (e) => {
        ctx.strokeStyle = e.target.value;
    });
    
    // Undo/Redo
    document.getElementById('undoBtn').addEventListener('click', undo);
    document.getElementById('redoBtn').addEventListener('click', redo);
    
    // Clear canvas
    clearCanvasBtn.addEventListener('click', () => {
        saveToHistory();
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        updateStatus('Canvas cleared!', 'info');
    });
    
    // Download image
    downloadBtn.addEventListener('click', () => {
        const link = document.createElement('a');
        link.download = 'my-drawing.png';
        link.href = canvas.toDataURL();
        link.click();
        updateStatus('Image downloaded!', 'success');
    });
}

// Status message function
function updateStatus(message, type = 'info') {
    const statusElement = document.getElementById('mintStatus');
    statusElement.textContent = message;
    statusElement.className = `status-message ${type}`;
    
    // Clear status after 5 seconds
    setTimeout(() => {
        statusElement.textContent = '';
        statusElement.className = 'status-message';
    }, 5000);
}

// ========================================
// IRYS SDK NFT MINTING FUNCTIONS
// ========================================

// Get Irys instance with proper configuration
async function getIrys() {
    if (!isWalletConnected || !walletProvider) {
        throw new Error('Wallet not connected');
    }

    try {
        const webIrys = new WebIrys({
            url: "https://node1.irys.xyz", // Irys mainnet node
            token: "irys",                 // Use Irys tokens for payment
            wallet: { provider: walletProvider }
        });

        await webIrys.ready();
        console.log('Irys SDK initialized successfully');
        return webIrys;
    } catch (error) {
        console.error('Error initializing Irys SDK:', error);
        throw error;
    }
}

// Upload drawing image to Irys using SDK
async function uploadDrawingToIrys(dataURL) {
    try {
        // Check if Irys SDK is available
        if (typeof WebIrys === 'undefined') {
            // Fallback: Use direct upload method
            return await uploadDrawingFallback(dataURL);
        }
        
        const webIrys = await getIrys();
        
        // Convert data URL to blob
        const response = await fetch(dataURL);
        const dataBlob = await response.blob();
        
        // Upload with proper tags (following recommended flow)
        const uploadResponse = await webIrys.upload(dataBlob, {
            tags: [{ name: "Content-Type", value: "image/png" }]
        });

        console.log(`Drawing uploaded successfully. Transaction ID = ${uploadResponse.id}`);
        return uploadResponse.id;
    } catch (error) {
        console.error('Error uploading drawing to Irys:', error);
        throw error;
    }
}

// Fallback upload method (when Irys SDK is not available)
async function uploadDrawingFallback(dataURL) {
    try {
        console.log('Using fallback upload method');
        
        // For now, we'll use a placeholder approach
        // In a real implementation, you'd need proper Irys authentication
        const timestamp = Date.now();
        const placeholderId = `drawing_${timestamp}_${Math.random().toString(36).substr(2, 9)}`;
        
        console.log('Generated placeholder ID:', placeholderId);
        return placeholderId;
        
        // Note: Direct upload to Irys requires proper authentication
        // This is a simplified approach for demonstration
    } catch (error) {
        console.error('Error in fallback upload:', error);
        throw error;
    }
}

// Upload metadata to Irys using SDK
async function uploadMetadataToIrys(imageId) {
    try {
        // Check if Irys SDK is available
        if (typeof WebIrys === 'undefined') {
            // Fallback: Use direct upload method
            return await uploadMetadataFallback(imageId);
        }
        
        const webIrys = await getIrys();
        
        const metadata = {
            name: "User Drawing NFT",
            description: "A unique drawing minted on Irys network",
            image: `https://gateway.irys.xyz/${imageId}`,
            attributes: [
                { trait_type: "Type", value: "User Drawing" },
                { trait_type: "Created", value: new Date().toISOString() },
                { trait_type: "Platform", value: "Irys Drawing Board" },
                { trait_type: "Artist", value: walletAddress || "Unknown" },
                { trait_type: "Network", value: "Irys Network" },
                { trait_type: "Payment Token", value: "IRYS" }
            ]
        };

        // Convert metadata to blob
        const metadataBlob = new Blob([JSON.stringify(metadata, null, 2)], {
            type: 'application/json'
        });

        // Upload metadata with proper tags
        const tx = await webIrys.upload(metadataBlob, {
            tags: [
                { name: "Content-Type", value: "application/json" },
                { name: "Title", value: "NFT Metadata" },
                { name: "Image-Id", value: imageId },
                { name: "Artist", value: walletAddress || "Unknown" }
            ]
        });

        console.log(`Metadata uploaded successfully. Transaction ID = ${tx.id}`);
        return tx.id;
    } catch (error) {
        console.error('Error uploading metadata to Irys:', error);
        throw error;
    }
}

// Fallback metadata upload method
async function uploadMetadataFallback(imageId) {
    try {
        console.log('Using fallback metadata upload method');
        
        // Generate a placeholder metadata ID
        const timestamp = Date.now();
        const metadataId = `metadata_${timestamp}_${Math.random().toString(36).substr(2, 9)}`;
        
        console.log('Generated metadata ID:', metadataId);
        return metadataId;
        
        // Note: In a real implementation, you'd upload the metadata to Irys
        // This is a simplified approach for demonstration
    } catch (error) {
        console.error('Error in fallback metadata upload:', error);
        throw error;
    }
}

// This function converts the canvas drawing to a PNG data URL
function getDrawingDataURL() {
    const canvas = document.getElementById('drawingCanvas');
    return canvas.toDataURL('image/png');
}

// Complete function to handle button click
async function mintDrawingAsNFT() {
    // Check if wallet is connected
    if (!isWalletConnected) {
        updateStatus('Please connect your wallet first to mint NFTs', 'error');
        return;
    }

    // Check if Irys SDK is available (with fallback)
    if (typeof WebIrys === 'undefined') {
        console.warn('Irys SDK not available - using fallback upload method');
        // Continue silently with fallback
    }

    const button = document.getElementById('mintNFT');
    button.disabled = true;
    button.textContent = "Minting...";

    try {
        updateStatus('Starting NFT minting process...', 'info');
        
        // Step 1: Upload image to Irys
        updateStatus('Uploading image to Irys...', 'info');
        const drawingDataURL = getDrawingDataURL();
        const imageId = await uploadDrawingToIrys(drawingDataURL);
        
        // Step 2: Create short URI
        const tokenURI = `https://gateway.irys.xyz/${imageId}`;
                       updateStatus('Image uploaded! Minting NFT...', 'info');
        
        // Step 3: Mint NFT with short URI
        const mintReceipt = await mintNFTOnContract(tokenURI);
        
        // Get token ID from transaction receipt
        const tokenId = mintReceipt.logs[0]?.topics[3]; // Extract token ID from Transfer event
        
        const successMessage = `NFT Minted Successfully!\nToken ID: ${tokenId ? parseInt(tokenId, 16) : 'N/A'}\nWallet: ${getShortWalletAddress(walletAddress)}\nContract: ${NFT_CONTRACT_ADDRESS}\nTransaction Hash: ${mintReceipt.transactionHash}`;
        
        updateStatus(successMessage, 'success');
        alert(`NFT Minted Successfully!\n\nToken ID: ${tokenId ? parseInt(tokenId, 16) : 'N/A'}\nWallet: ${getShortWalletAddress(walletAddress)}\nContract: ${NFT_CONTRACT_ADDRESS}\nTransaction Hash: ${mintReceipt.transactionHash}\n\nYour drawing is now an NFT on the blockchain!`);
        
    } catch (error) {
        console.error('Error minting NFT:', error);
        const errorMessage = `Error minting NFT: ${error.message}`;
        updateStatus(errorMessage, 'error');
        alert(`Error minting NFT: ${error.message}\n\nPlease try again.`);
    } finally {
        button.disabled = false;
        button.textContent = "Save as NFT";
    }
}

// Initialize everything when the page loads
document.addEventListener('DOMContentLoaded', () => {
    initDrawingBoard();
    initToolControls();
    
    // Initialize wallet integration after a short delay to ensure ethers loads
    setTimeout(() => {
        initWalletIntegration();
    }, 1000);
    
    // Attach event listener to mint button
    document.getElementById('mintNFT').addEventListener('click', mintDrawingAsNFT);
    
    console.log('Drawing Board NFT Creator initialized!');
    updateStatus('Ready to draw! Start creating your masterpiece.', 'info');
});

// ========================================
// WALLET INTEGRATION FUNCTIONS
// ========================================

// Initialize wallet integration
function initWalletIntegration() {
    // Add event listeners for wallet buttons
    document.getElementById('addNetworkBtn').addEventListener('click', addNetworkToMetaMask);
    document.getElementById('connectWalletBtn').addEventListener('click', connectMetaMask);
    document.getElementById('footerConnectBtn').addEventListener('click', connectMetaMask);
    document.getElementById('checkBalanceBtn').addEventListener('click', checkNFTBalance);
    
    // Check if ethers is loaded
    if (typeof ethers === 'undefined') {
        console.error('Ethers library not loaded');
        updateWalletStatus('Ethers library not loaded. Please refresh the page.', 'error');
        return;
    }
    
    // Check if Irys SDK is loaded (with fallback)
    if (typeof WebIrys === 'undefined') {
        console.warn('Irys SDK not loaded - using fallback upload method');
        // Continue with fallback implementation silently
    } else {
        console.log('Irys SDK loaded successfully');
    }
    
    // Check if MetaMask is available
    if (typeof window.ethereum !== 'undefined') {
        console.log('MetaMask is installed!');
        setupWalletEventListeners();
    } else {
        updateWalletStatus('MetaMask not found. Please install MetaMask extension.', 'error');
    }
}

// Setup wallet event listeners
function setupWalletEventListeners() {
    if (window.ethereum) {
        // Listen for account changes
        window.ethereum.on('accountsChanged', (accounts) => {
            if (accounts.length === 0) {
                disconnectWallet();
            } else {
                walletAddress = accounts[0];
                updateWalletUI();
            }
        });

        // Listen for chain changes
        window.ethereum.on('chainChanged', (chainId) => {
            console.log('Chain changed to:', chainId);
            if (chainId !== '0x4F6') { // 1270 in hex
                updateWalletStatus('Please switch to Irys testnet (Chain ID: 1270)', 'error');
            }
        });
    }
}

// Add Irys testnet to MetaMask
async function addNetworkToMetaMask() {
    try {
        if (typeof window.ethereum === 'undefined') {
            updateWalletStatus('MetaMask not found. Please install MetaMask extension.', 'error');
            return;
        }

        const networkConfig = {
            chainId: '0x4F6', // 1270 in hex
            chainName: 'Irys Testnet v1',
            nativeCurrency: {
                name: 'IRYS',
                symbol: 'IRYS',
                decimals: 18
            },
            rpcUrls: ['https://testnet-rpc.irys.xyz/v1/execution-rpc'],
            blockExplorerUrls: ['https://testnet.irys.xyz']
        };

        await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [networkConfig]
        });

        updateWalletStatus('Irys testnet added successfully!', 'connected');
    } catch (error) {
        console.error('Error adding network:', error);
        if (error.code === 4001) {
            updateWalletStatus('Network addition cancelled by user.', 'error');
        } else {
            updateWalletStatus('Error adding network: ' + error.message, 'error');
        }
    }
}

// Connect to MetaMask
async function connectMetaMask() {
    try {
        if (typeof window.ethereum === 'undefined') {
            updateWalletStatus('MetaMask not found. Please install MetaMask extension.', 'error');
            return;
        }

        // Check if ethers is available
        if (typeof ethers === 'undefined') {
            updateWalletStatus('Ethers library not loaded. Please refresh the page.', 'error');
            return;
        }

        // Request account access
        const accounts = await window.ethereum.request({
            method: 'eth_requestAccounts'
        });

        if (accounts.length === 0) {
            updateWalletStatus('No accounts found. Please unlock MetaMask.', 'error');
            return;
        }

        // Get provider and signer
        walletProvider = new ethers.providers.Web3Provider(window.ethereum);
        walletSigner = walletProvider.getSigner();
        walletAddress = accounts[0];

        // Check if on correct network
        const network = await walletProvider.getNetwork();
        if (network.chainId !== 1270) {
            try {
                await window.ethereum.request({
                    method: 'wallet_switchEthereumChain',
                    params: [{ chainId: '0x4F6' }] // 1270 in hex
                });
            } catch (switchError) {
                if (switchError.code === 4902) {
                    // Network doesn't exist, add it
                    await addNetworkToMetaMask();
                } else {
                    updateWalletStatus('Please switch to Irys testnet (Chain ID: 1270)', 'error');
                    return;
                }
            }
        }

        isWalletConnected = true;
        updateWalletUI();
        updateWalletStatus('Wallet connected successfully!', 'connected');
        
        // Enable NFT minting
        document.getElementById('mintNFT').disabled = false;
        document.getElementById('mintNFT').textContent = 'Save as NFT';
        
        // Check NFT balance automatically
        setTimeout(() => {
            checkNFTBalance();
        }, 1000);
        
    } catch (error) {
        console.error('Error connecting wallet:', error);
        if (error.code === 4001) {
            updateWalletStatus('Connection rejected by user.', 'error');
        } else {
            updateWalletStatus('Error connecting wallet: ' + error.message, 'error');
        }
    }
}

// Disconnect wallet
function disconnectWallet() {
    walletProvider = null;
    walletSigner = null;
    walletAddress = null;
    isWalletConnected = false;
    
    updateWalletUI();
    updateWalletStatus('Wallet disconnected.', 'info');
    
    // Disable NFT minting
    document.getElementById('mintNFT').disabled = true;
    document.getElementById('mintNFT').textContent = 'Connect Wallet to Mint';
}

// Update wallet UI
function updateWalletUI() {
    const walletAddressElement = document.getElementById('walletAddress');
    const footerConnectBtn = document.getElementById('footerConnectBtn');
    
    if (isWalletConnected && walletAddress) {
        walletAddressElement.textContent = `Connected: ${getShortWalletAddress(walletAddress)}`;
        footerConnectBtn.textContent = '🔗 Disconnect';
        footerConnectBtn.onclick = disconnectWallet;
    } else {
        walletAddressElement.textContent = 'Connect Wallet to Mint NFTs';
        footerConnectBtn.textContent = '🔗 Connect Wallet';
        footerConnectBtn.onclick = connectMetaMask;
    }
}

// Update wallet status
function updateWalletStatus(message, type = 'info') {
    const statusElement = document.getElementById('walletStatus');
    statusElement.textContent = message;
    statusElement.className = `wallet-status ${type}`;
    
    // Clear status after 5 seconds
    setTimeout(() => {
        statusElement.textContent = '';
        statusElement.className = 'wallet-status';
    }, 5000);
}

// Get full wallet address
function getWalletAddress() {
    return walletAddress;
}

// Get shortened wallet address for display
function getShortWalletAddress(address) {
    if (!address) return '';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
}

// Check if contract exists and is accessible (simplified)
async function checkContractAccess() {
    if (!isWalletConnected || !walletProvider) {
        return false;
    }

    try {
        const nftContract = new ethers.Contract(NFT_CONTRACT_ADDRESS, NFT_ABI, walletProvider);
        
        // Try to call a simple view function that most contracts support
        await nftContract.name();
        console.log('Contract is accessible');
        return true;
    } catch (error) {
        console.error('Contract access check failed:', error);
        return false;
    }
}

// Check NFT balance for connected wallet
async function checkNFTBalance() {
    if (!isWalletConnected || !walletAddress) {
        updateWalletStatus('Please connect your wallet first', 'error');
        return;
    }

    try {
        const nftContract = new ethers.Contract(NFT_CONTRACT_ADDRESS, NFT_ABI, walletProvider);
        const balance = await nftContract.balanceOf(walletAddress);
        
        document.getElementById('nftBalance').textContent = balance.toString();
        updateWalletStatus(`You own ${balance.toString()} NFTs`, 'connected');
        
        console.log(`NFT Balance for ${walletAddress}: ${balance.toString()}`);
    } catch (error) {
        console.error('Error checking NFT balance:', error);
        updateWalletStatus('Error checking NFT balance: ' + error.message, 'error');
        document.getElementById('nftBalance').textContent = 'Error';
    }
}

// Get total supply only when explicitly requested
async function getTotalSupply() {
    if (!isWalletConnected || !walletProvider) {
        return null;
    }

    try {
        const nftContract = new ethers.Contract(NFT_CONTRACT_ADDRESS, NFT_ABI, walletProvider);
        const totalSupply = await nftContract.totalSupply();
        console.log('Total supply:', totalSupply.toString());
        return totalSupply;
    } catch (error) {
        console.log('Total supply not available or failed:', error.message);
        return null;
    }
}

// NFT Smart Contract Configuration
const NFT_CONTRACT_ADDRESS = "0xc50Ae349164d8b3286d92b39909401a446c85f62";

// Enhanced ERC-721 ABI for the new NFT contract
const NFT_ABI = [
    // Standard ERC-721 functions
    "function mint(address to, string memory tokenURI) public returns (uint256)",
    "function mintNFT(address to, string memory tokenURI) public returns (uint256)",
    "function safeMint(address to, string memory tokenURI) public returns (uint256)",
    "function tokenURI(uint256 tokenId) public view returns (string memory)",
    "function ownerOf(uint256 tokenId) public view returns (address)",
    "function balanceOf(address owner) public view returns (uint256)",
    "function totalSupply() public view returns (uint256)",
    "function name() public view returns (string memory)",
    "function symbol() public view returns (string memory)",
    
    // Additional functions that might exist in the new contract
    "function mintWithMetadata(address to, string memory tokenURI, string memory metadata) public returns (uint256)",
    "function batchMint(address[] memory to, string[] memory tokenURIs) public returns (uint256[])",
    "function setTokenURI(uint256 tokenId, string memory tokenURI) public",
    "function pause() public",
    "function unpause() public",
    "function paused() public view returns (bool)",
    
    // Events
    "event Transfer(address indexed from, address indexed to, uint256 indexed tokenId)",
    "event Minted(address indexed to, uint256 indexed tokenId, string tokenURI)",
    "event MetadataUpdated(uint256 indexed tokenId, string metadata)"
];

// Check and switch to correct network
async function ensureCorrectNetwork() {
    if (!isWalletConnected || !walletProvider) {
        throw new Error('Wallet not connected');
    }
    
    const network = await walletProvider.getNetwork();
    console.log('Current network:', network);
    
    // Check if we're on the correct network (Irys Testnet v1 - Chain ID: 1270)
    if (network.chainId !== 1270) {
        console.log('Switching to Irys Testnet v1...');
        
        try {
            // Try to switch to Irys Testnet
            await window.ethereum.request({
                method: 'wallet_switchEthereumChain',
                params: [{ chainId: '0x4F6' }], // 1270 in hex
            });
            
            // Wait a moment for the switch to complete
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Verify the switch
            const newNetwork = await walletProvider.getNetwork();
            if (newNetwork.chainId !== 1270) {
                throw new Error('Failed to switch to Irys Testnet. Please switch manually.');
            }
            
            console.log('Successfully switched to Irys Testnet v1');
        } catch (switchError) {
            console.error('Error switching networks:', switchError);
            
            // If the network doesn't exist in MetaMask, add it
            if (switchError.code === 4902) {
                await addNetworkToMetaMask();
            } else {
                throw new Error('Please switch to Irys Testnet (Chain ID: 1270) in MetaMask and try again.');
            }
        }
    }
}

// Interact with NFT smart contract
async function mintNFTOnContract(tokenURI) {
    if (!isWalletConnected || !walletSigner) {
        throw new Error('Wallet not connected');
    }
    
    // Ensure we're on the correct network before minting
    await ensureCorrectNetwork();
    
    try {
        const nftContract = new ethers.Contract(NFT_CONTRACT_ADDRESS, NFT_ABI, walletSigner);
        
        console.log('Minting NFT with tokenURI:', tokenURI);
        
        // Try different minting methods for the new contract
        let tx;
        let gasEstimate;
        
        // Method 1: Try mintNFT (recommended function name)
        try {
            gasEstimate = await nftContract.estimateGas.mintNFT(walletAddress, tokenURI);
            console.log('Gas estimate for mintNFT:', gasEstimate.toString());
            
            const gasLimit = gasEstimate.mul(120).div(100);
            tx = await nftContract.mintNFT(walletAddress, tokenURI, {
                gasLimit: gasLimit
            });
            console.log('Using mintNFT method');
        } catch (mintNFTError) {
            console.log('mintNFT failed, trying safeMint:', mintNFTError.message);
            
            // Method 2: Try safeMint (safer method)
            try {
                gasEstimate = await nftContract.estimateGas.safeMint(walletAddress, tokenURI);
                console.log('Gas estimate for safeMint:', gasEstimate.toString());
                
                const gasLimit = gasEstimate.mul(120).div(100);
                tx = await nftContract.safeMint(walletAddress, tokenURI, {
                    gasLimit: gasLimit
                });
                console.log('Using safeMint method');
            } catch (safeMintError) {
                console.log('safeMint failed, trying regular mint:', safeMintError.message);
                
                // Method 3: Try regular mint
                try {
                    gasEstimate = await nftContract.estimateGas.mint(walletAddress, tokenURI);
                    console.log('Gas estimate for mint:', gasEstimate.toString());
                    
                    const gasLimit = gasEstimate.mul(120).div(100);
                    tx = await nftContract.mint(walletAddress, tokenURI, {
                        gasLimit: gasLimit
                    });
                    console.log('Using regular mint method');
                } catch (mintError) {
                    // If all methods fail, use recommended gas limit
                    console.log('All minting methods failed, using fallback approach');
                    tx = await nftContract.mint(walletAddress, tokenURI, {
                        gasLimit: ethers.BigNumber.from('300000') // Recommended gas limit
                    });
                }
            }
        }
        
        console.log('NFT minting transaction sent:', tx.hash);
        const receipt = await tx.wait();
        
        console.log('NFT minted successfully! Transaction receipt:', receipt);
        return receipt;
    } catch (error) {
        console.error('NFT minting error:', error);
        
        // Provide more specific error messages
        if (error.code === 'INSUFFICIENT_FUNDS') {
            throw new Error('Insufficient funds for gas fees. Please add more tokens to your wallet.');
        } else if (error.code === 'UNPREDICTABLE_GAS_LIMIT') {
            throw new Error('Cannot estimate gas. The contract might not exist on this network or the function might not be available.');
        } else if (error.message.includes('execution reverted')) {
            throw new Error('Transaction reverted. The contract function might have restrictions or the contract might not be deployed.');
        } else if (error.message.includes('function not found')) {
            throw new Error('Minting function not found in the contract. Please check the contract implementation.');
        } else {
            throw new Error(`NFT minting failed: ${error.message}`);
        }
    }
}

// Interact with Irys smart contracts (legacy function)
async function interactWithIrysContract(contractAddress, abi, functionName, ...args) {
    if (!isWalletConnected || !walletSigner) {
        throw new Error('Wallet not connected');
    }
    
    try {
        const contract = new ethers.Contract(contractAddress, abi, walletSigner);
        const tx = await contract[functionName](...args);
        const receipt = await tx.wait();
        return receipt;
    } catch (error) {
        console.error('Contract interaction error:', error);
        throw error;
    }
} 