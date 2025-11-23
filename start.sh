#!/bin/bash

# Quick Start Script for Support Ticketing System

echo "=================================================="
echo "  Support Ticketing System - Quick Start"
echo "=================================================="
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.7 or higher."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 14 or higher."
    exit 1
fi

echo "✓ Python and Node.js are installed"
echo ""

# Install Python dependencies if needed
if [ ! -d "venv" ]; then
    echo "📦 Creating Python virtual environment..."
    python3 -m venv venv
fi

echo "📦 Installing Python dependencies..."
source venv/bin/activate
pip install -q -r requirements.txt

echo "✓ Python dependencies installed"
echo ""

# Install Node dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing Node.js dependencies..."
    npm install
    echo "✓ Node.js dependencies installed"
    echo ""
fi

echo "=================================================="
echo "  Starting Application..."
echo "=================================================="
echo ""
echo "🚀 Starting Flask backend on http://127.0.0.1:5000"
echo "🚀 Starting React frontend on http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Start Flask in background
python app.py &
FLASK_PID=$!

# Wait a bit for Flask to start
sleep 2

# Start React
npm start

# Cleanup: Kill Flask when React stops
kill $FLASK_PID
