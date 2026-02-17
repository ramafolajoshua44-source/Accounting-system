# Accounting System App

This is a **feature-based** React application for an Accounting System, built with TypeScript and Vite.

## ⚠️ Prerequisite: Node.js Required

**You do not have Node.js installed or it is not in your PATH.**
To run this application, you **MUST** install Node.js.

1.  Download Node.js from [nodejs.org](https://nodejs.org/).
2.  Install it.
3.  Restart your terminal/computer.

## Project Structure

```
src/
├── app/            # Global app setup
├── assets/         # Static assets
├── components/     # Shared UI components
├── config/         # App configuration
├── features/       # Feature modules (The core logic)
│   ├── accounts/       # Chart of Accounts
│   ├── auth/           # Authentication
│   ├── dashboard/      # Main Dashboard
│   ├── reports/        # Financial Reports
│   └── transactions/   # Journal Entries
├── hooks/          # Shared hooks
├── lib/            # Library configurations
├── services/       # API services
├── types/          # Shared types
└── utils/          # Utility functions
```

## Getting Started

Once you have installed Node.js:

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Start the Development Server:**
    ```bash
    npm run dev
    ```

3.  **Build for Production:**
    ```bash
    npm run build
    ```

## Features Implemented (Scaffolding)

- **Dashboard**: Overview of assets, liabilities, and equity.
- **Accounts**: List/Table view of Chart of Accounts.
- **Transactions**: Journal entry view.
- **Reports**: Placeholders for Balance Sheet and P&L.
