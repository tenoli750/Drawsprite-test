#!/usr/bin/env python3
"""
Simple HTTP Server for Drawing Board NFT Creator
Run this script to serve the application locally
"""

import http.server
import socketserver
import os
import webbrowser
from pathlib import Path

# Configuration
PORT = 8000
DIRECTORY = Path(__file__).parent

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    """Custom HTTP request handler with CORS support"""
    
    def end_headers(self):
        # Add CORS headers for Irys API calls
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()
    
    def do_OPTIONS(self):
        """Handle preflight OPTIONS requests"""
        self.send_response(200)
        self.end_headers()

def main():
    """Main function to start the server"""
    
    # Change to the directory containing this script
    os.chdir(DIRECTORY)
    
    # Create server
    with socketserver.TCPServer(("", PORT), CustomHTTPRequestHandler) as httpd:
        print("=" * 60)
        print("🎨 Drawing Board NFT Creator - Local Server")
        print("=" * 60)
        print(f"📁 Serving files from: {DIRECTORY}")
        print(f"🌐 Server running at: http://localhost:{PORT}")
        print(f"📱 Mobile access: http://[your-ip]:{PORT}")
        print("=" * 60)
        print("📋 Available files:")
        
        # List available files
        for file in DIRECTORY.glob("*"):
            if file.is_file() and file.suffix in ['.html', '.css', '.js', '.md', '.py']:
                print(f"   📄 {file.name}")
        
        print("=" * 60)
        print("🚀 Opening browser automatically...")
        print("💡 Press Ctrl+C to stop the server")
        print("=" * 60)
        
        # Open browser automatically
        try:
            webbrowser.open(f'http://localhost:{PORT}')
        except:
            print("⚠️  Could not open browser automatically")
            print(f"   Please open: http://localhost:{PORT}")
        
        # Start server
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Server stopped by user")
            print("👋 Goodbye!")

if __name__ == "__main__":
    main() 