#!/usr/bin/env python3
"""
Startup script for the Code Review Assistant frontend
"""

import os
import sys
import subprocess
from pathlib import Path

def check_node_version():
    """Check if Node.js is installed and version is compatible"""
    try:
        result = subprocess.run(["node", "--version"], capture_output=True, text=True)
        if result.returncode == 0:
            version = result.stdout.strip()
            print(f"✅ Node.js {version} detected")
            return True
        else:
            print("❌ Node.js not found")
            return False
    except FileNotFoundError:
        print("❌ Node.js not found. Please install Node.js 16+ from https://nodejs.org")
        return False

def check_npm_packages():
    """Check if npm packages are installed"""
    package_json = Path("frontend/package.json")
    node_modules = Path("frontend/node_modules")
    
    if not package_json.exists():
        print("❌ package.json not found in frontend directory")
        return False
    
    if not node_modules.exists():
        print("❌ node_modules not found")
        print("Please run: cd frontend && npm install")
        return False
    
    print("✅ npm packages are installed")
    return True

def start_dev_server():
    """Start the Vite development server"""
    print("\n🚀 Starting Code Review Assistant frontend...")
    print("📍 Frontend will be available at: http://localhost:3000")
    print("\nPress Ctrl+C to stop the server\n")
    
    try:
        # Change to frontend directory
        frontend_dir = Path("frontend")
        if not frontend_dir.exists():
            print("❌ Frontend directory not found")
            return
        
        os.chdir(frontend_dir)
        
        # Start the development server
        subprocess.run(["npm", "run", "dev"])
    except KeyboardInterrupt:
        print("\n👋 Development server stopped")
    except Exception as e:
        print(f"❌ Error starting development server: {e}")

def main():
    """Main startup function"""
    print("🔍 Code Review Assistant - Frontend Startup")
    print("=" * 50)
    
    # Check prerequisites
    if not check_node_version():
        return
    
    if not check_npm_packages():
        return
    
    # Start the development server
    start_dev_server()

if __name__ == "__main__":
    main()
