import React from 'react';
import { Sparkline } from '../../components/Sparkline';

export const Dashboard = () => {
    return (
        <div className="p-2 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
                <button className="text-blue-500 text-sm font-medium hover:underline">Edit Dashboard</button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Left Column: Bank Accounts */}
                <div className="space-y-6">
                    {/* Bank Account 1 */}
                    <div className="bg-white rounded border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="text-lg font-bold text-blue-600 cursor-pointer">Business Bank Account</h3>
                                <p className="text-gray-500 text-sm">098-765-43210987</p>
                            </div>
                            <button className="text-gray-400 hover:text-gray-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg>
                            </button>
                        </div>

                        <div className="flex justify-between items-end mt-4">
                            <div className="w-1/2">
                                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Statement Balance</h4>
                                <p className="text-2xl font-bold text-gray-800">12,450.00</p>
                                <p className="text-xs text-gray-400 mt-1">17 Feb 2026</p>
                            </div>
                            <div className="w-1/2 flex flex-col items-end">
                                <div className="w-32 mb-2">
                                    <Sparkline data={[10000, 11000, 10500, 12000, 11800, 12450]} color="#10b981" />
                                </div>
                                <div className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full font-medium">
                                    28 items to reconcile
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bank Account 2 */}
                    <div className="bg-white rounded border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="text-lg font-bold text-blue-600 cursor-pointer">Business Savings</h3>
                                <p className="text-gray-500 text-sm">098-765-11112222</p>
                            </div>
                            <button className="text-gray-400 hover:text-gray-600">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"></path></svg>
                            </button>
                        </div>

                        <div className="flex justify-between items-end mt-4">
                            <div className="w-1/2">
                                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Statement Balance</h4>
                                <p className="text-2xl font-bold text-gray-800">55,000.00</p>
                                <p className="text-xs text-gray-400 mt-1">17 Feb 2026</p>
                            </div>
                            <div className="w-1/2 flex flex-col items-end">
                                <div className="w-32 mb-2">
                                    <Sparkline data={[50000, 51000, 52000, 53000, 54000, 55000]} color="#3b82f6" />
                                </div>
                                <div className="text-green-600 text-xs font-medium flex items-center">
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                    Reconciled
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Total Cash In/Out */}
                    <div className="bg-white rounded border border-gray-200 p-4 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-800 mb-4">Total cash in and out</h3>
                        <div className="h-40 bg-gray-50 rounded flex items-center justify-center text-gray-400">
                            [Bar Chart Placeholder]
                        </div>
                    </div>
                </div>

                {/* Right Column: Other Widgets */}
                <div className="space-y-6">

                    {/* Account Watchlist */}
                    <div className="bg-white rounded border border-gray-200 p-4 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-800 mb-4">Account Watchlist</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between border-b border-gray-100 pb-2">
                                <div>
                                    <p className="font-medium text-gray-700">Advertising</p>
                                    <p className="text-xs text-gray-500">YTD</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-gray-800">1,200.00</p>
                                    <p className="text-xs text-red-500">+15%</p>
                                </div>
                            </div>
                            <div className="flex justify-between border-b border-gray-100 pb-2">
                                <div>
                                    <p className="font-medium text-gray-700">Entertainment</p>
                                    <p className="text-xs text-gray-500">YTD</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-gray-800">450.00</p>
                                    <p className="text-xs text-green-500">-5%</p>
                                </div>
                            </div>
                            <div className="flex justify-between pt-1">
                                <div>
                                    <p className="font-medium text-gray-700">Inventory</p>
                                    <p className="text-xs text-gray-500">YTD</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-gray-800">8,500.00</p>
                                    <p className="text-xs text-gray-400">0%</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Invoices Owed to You */}
                    <div className="bg-white rounded border border-gray-200 p-4 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-800 mb-4">Invoices owed to you</h3>
                        <div className="flex items-center mb-4">
                            <div className="w-1/3">
                                <h4 className="text-xs font-semibold text-gray-500 uppercase">Draft</h4>
                                <p className="text-xl font-bold text-gray-400">0.00</p>
                            </div>
                            <div className="w-1/3 border-l pl-4">
                                <h4 className="text-xs font-semibold text-gray-500 uppercase">Awaiting Payment</h4>
                                <p className="text-xl font-bold text-red-600">4,250.00</p>
                            </div>
                            <div className="w-1/3 border-l pl-4">
                                <h4 className="text-xs font-semibold text-gray-500 uppercase">Overdue</h4>
                                <p className="text-xl font-bold text-red-800">1,100.00</p>
                            </div>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-red-500 w-[70%]"></div>
                        </div>
                    </div>

                    {/* Bills you need to pay */}
                    <div className="bg-white rounded border border-gray-200 p-4 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-800 mb-4">Bills you need to pay</h3>
                        <div className="flex items-center mb-4">
                            <div className="w-1/3">
                                <h4 className="text-xs font-semibold text-gray-500 uppercase">Draft</h4>
                                <p className="text-xl font-bold text-gray-400">150.00</p>
                            </div>
                            <div className="w-1/3 border-l pl-4">
                                <h4 className="text-xs font-semibold text-gray-500 uppercase">Awaiting Payment</h4>
                                <p className="text-xl font-bold text-gray-700">890.00</p>
                            </div>
                            <div className="w-1/3 border-l pl-4">
                                <h4 className="text-xs font-semibold text-gray-500 uppercase">Overdue</h4>
                                <p className="text-xl font-bold text-red-600">0.00</p>
                            </div>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-gray-500 w-[20%]"></div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
