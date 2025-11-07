# Deploying Ai Architect to iOS (with Capacitor)

This guide packages the existing Vite web app into a native iOS shell using Capacitor and Xcode.

> Important: Do not bundle API secrets (like GEMINI_API_KEY) inside the iOS app. Prefer a backend proxy. If you must configure non-secret values, use public env vars at build time.

## Prerequisites
- Xcode (open once after installing to finish setup)
- Homebrew: https://brew.sh
- CocoaPods: `brew install cocoapods`
- Node.js and npm
- Xcode Command Line Tools: `xcode-select --install` (optional but recommended)

## 1) Build the web app (Vite)
