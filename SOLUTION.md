# Banking REST Service – Solution

## 1. Overview

This is a time-boxed AI-driven take-home project implementing a basic banking REST API in **Node.js**, **Express**, and **SQLite**.
The service supports:

- Account holder registration & authentication (JWT)
- Managing accounts
- Viewing and creating transactions
- Money transfers between accounts
- Issuing cards
- Viewing statements

The project is structured for quick setup, clear API usage, and extendability.

---

## 2. Setup Instructions

### **Prerequisites**

- Node.js v18+ (tested with v20)
- npm v9+
- SQLite (via `better-sqlite3`, no separate install needed)

### **Installation**

```bash
git clone <your-repo-url>
cd <your-repo-name>

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit `.env` to set your JWT secret, DB path, etc.

# Run migrations
node src/migrate.js

# Start the server
npm run dev
```
