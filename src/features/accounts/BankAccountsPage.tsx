import React from 'react';
import { Sparkline } from '../../components/Sparkline';

interface BankAccountsPageProps {
    onNavigate?: (view: string) => void;
}

export const BankAccountsPage = ({ onNavigate }: BankAccountsPageProps) => {
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-semibold text-gray-800">Bank Accounts</h1>
                <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded shadow text-sm font-medium">
                    Add Bank Account
                </button>
            </div>

            <div className="space-y-6">
                {/* Account Card 1 */}
                <div className="bg-white rounded border border-gray-200 p-6 shadow-sm">
                    <div className="flex flex-col md:flex-row justify-between">

                        {/* Left Info */}
                        <div className="mb-4 md:mb-0">
                            <h2 className="text-xl font-bold text-blue-600 cursor-pointer hover:underline mb-1">Business Bank Account</h2>
                            <p className="text-gray-500 text-sm mb-4">098-765-43210987</p>

                            <div className="mb-2">
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Statement Balance</p>
                                <p className="text-3xl font-bold text-gray-800">12,450.00</p>
                                <p className="text-xs text-gray-400">17 Feb 2026</p>
                            </div>

                            <div className="mb-4">
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Xero Balance</p>
                                <p className="text-xl font-semibold text-gray-600">12,450.00</p>
                            </div>
                        </div>

                        {/* Middle Graph */}
                        <div className="flex-1 px-0 md:px-12 flex items-center justify-center">
                            <div className="w-full h-32">
                                <Sparkline data={[10000, 10200, 11500, 11000, 12000, 11800, 12200, 12450]} color="#10b981" />
                            </div>
                        </div>

                        {/* Right Actions */}
                        <div className="flex flex-col items-end justify-between min-w-[200px]">
                            <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
                                28 items to reconcile
                            </div>

                            <div className="flex space-x-2">
                                <button
                                    onClick={() => onNavigate && onNavigate('reconciliation')}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium"
                                >
                                    Reconcile 28 items
                                </button>
                                <button className="text-gray-500 hover:bg-gray-100 p-2 rounded">
                                    <span className="sr-only">Settings</span>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Account Card 2 */}
                <div className="bg-white rounded border border-gray-200 p-6 shadow-sm">
                    <div className="flex flex-col md:flex-row justify-between">

                        {/* Left Info */}
                        <div className="mb-4 md:mb-0">
                            <h2 className="text-xl font-bold text-blue-600 cursor-pointer hover:underline mb-1">Business Savings</h2>
                            <p className="text-gray-500 text-sm mb-4">098-765-11112222</p>

                            <div className="mb-2">
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Statement Balance</p>
                                <p className="text-3xl font-bold text-gray-800">55,000.00</p>
                                <p className="text-xs text-gray-400">17 Feb 2026</p>
                            </div>

                            <div className="mb-4">
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Xero Balance</p>
                                <p className="text-xl font-semibold text-gray-600">55,000.00</p>
                            </div>
                        </div>

                        {/* Middle Graph */}
                        <div className="flex-1 px-0 md:px-12 flex items-center justify-center">
                            <div className="w-full h-32">
                                <Sparkline data={[50000, 50500, 51000, 52000, 53500, 54000, 54500, 55000]} color="#3b82f6" />
                            </div>
                        </div>

                        {/* Right Actions */}
                        <div className="flex flex-col items-end justify-between min-w-[200px]">
                            <div className="text-green-600 font-medium flex items-center mb-4">
                                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                Great job! Reconciled
                            </div>

                            <div className="flex space-x-2">
                                <button className="text-gray-500 hover:bg-gray-100 p-2 rounded">
                                    <span className="sr-only">Settings</span>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};
