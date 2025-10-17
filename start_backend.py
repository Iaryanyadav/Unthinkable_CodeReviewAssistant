#!/usr/bin/env python3
"""
Startup script for the Code Review Assistant backend
"""

import os
import sys
import subprocess
from pathlib import Path

def check_python_version():
    """Check if Python version is compatible"""
    if sys.version_info < (3, 8):
        print("❌ Python 3.8 or higher is required")
        sys.exit(1)
    print(f"✅ Python {sys.version_info.major}.{sys.version_info.minor} detected")

def check_requirements():
    """Check if requirements are installed"""
    try:
        import fastapi
        import uvicorn
        import openai
        import sqlalchemy
        print("✅ All required packages are installed")
        return True
    except ImportError as e:
        print(f"❌ Missing package: {e.name}")
        print("Please install requirements: pip install -r requirements.txt")
        return False

def check_env_file():
    """Check if environment file exists"""
    env_file = Path(".env")
    if not env_file.exists():
        print("⚠️  .env file not found")
        print("Please copy env.example to .env and configure your settings")
        return False
    print("✅ Environment file found")
    return True

def check_openai_key():
    """Check if OpenAI API key is configured"""
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key or api_key == "your_openai_api_key_here":
        print("⚠️  OpenAI API key not configured")
        print("Please set OPENAI_API_KEY in your .env file")
        return False
    print("✅ OpenAI API key configured")
    return True

def start_server():
    """Start the FastAPI server"""
    print("\n🚀 Starting Code Review Assistant backend...")
    print("📍 Server will be available at: http://localhost:8000")
    print("📚 API documentation at: http://localhost:8000/docs")
    print("\nPress Ctrl+C to stop the server\n")
    
    try:
        # Change to backend directory
        backend_dir = Path("backend")
        if backend_dir.exists():
            os.chdir(backend_dir)
        
        # Start the server
        subprocess.run([
            sys.executable, "-m", "uvicorn", 
            "main:app", 
            "--host", "0.0.0.0", 
            "--port", "8000", 
            "--reload"
        ])
    except KeyboardInterrupt:
        print("\n👋 Server stopped")
    except Exception as e:
        print(f"❌ Error starting server: {e}")

def main():
    """Main startup function"""
    print("🔍 Code Review Assistant - Backend Startup")
    print("=" * 50)
    
    # Check prerequisites
    check_python_version()
    
    if not check_requirements():
        return
    
    if not check_env_file():
        return
    
    if not check_openai_key():
        return
    
    # Start the server
    start_server()

if __name__ == "__main__":
    main()
