import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Dashboard } from './features/dashboard/Dashboard'
import { AccountsList } from './features/accounts/AccountsList'
import { BankAccountsPage } from './features/accounts/BankAccountsPage'
import { Reconciliation } from './features/transactions/Reconciliation'
import { TransactionJournal } from './features/transactions/TransactionJournal'
import { ManualJournals } from './features/accounting/ManualJournals'
import { FinancialReports } from './features/reports/FinancialReports'
import './App.css'

// Expanded view types to match Xero menu
type View = 'dashboard' | 'sales' | 'purchases' | 'reporting' | 'payroll' | 'accounting' | 'tax' | 'contacts' | 'home' | 'bank-accounts' | 'reconciliation' | 'chart-of-accounts' | 'manual-journals' | 'reports';

function App() {
    const [currentView, setCurrentView] = useState<View>('dashboard');

    const renderView = () => {
        switch (currentView) {
            case 'home':
            case 'dashboard': return <Dashboard />;

            // Accounting Module
            case 'accounting': return <BankAccountsPage onNavigate={(view) => setCurrentView(view as View)} />;
            case 'bank-accounts': return <BankAccountsPage onNavigate={(view) => setCurrentView(view as View)} />;
            case 'reconciliation': return <Reconciliation />;
            case 'chart-of-accounts': return <AccountsList />;
            case 'manual-journals': return <ManualJournals />;

            // Reports
            case 'reporting':
            case 'reports': return <FinancialReports />;

            // Placeholders
            case 'sales':
            case 'purchases':
                return <div className="p-8"><h2 className="text-2xl font-bold">Business Module</h2><p>Sales/Purchases placeholders</p></div>;
            case 'contacts': return <div className="p-8"><h2 className="text-2xl font-bold">Contacts</h2><p>Manager your contacts here.</p></div>;
            case 'payroll': return <div className="p-8"><h2 className="text-2xl font-bold">Payroll</h2><p>Payroll module coming soon.</p></div>;
            case 'tax': return <div className="p-8"><h2 className="text-2xl font-bold">Tax</h2><p>Tax module coming soon.</p></div>;

            case 'transactions': return <TransactionJournal />;
            default: return <Dashboard />;
        }
    };

    return (
        <div className="App min-h-screen bg-[#f4f5f6]">
            <Navbar currentView={currentView} onNavigate={(view) => setCurrentView(view as View)} />

            <main className="container mx-auto py-6 px-4">
                {renderView()}
            </main>
        </div>
    )
}

export default App
