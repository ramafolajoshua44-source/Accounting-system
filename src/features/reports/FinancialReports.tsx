import React, { useState } from 'react';

export const FinancialReports = () => {
    const [activeTab, setActiveTab] = useState('Balance Sheet');

    return (
        <div className="bg-white rounded shadow-sm border border-gray-200 p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Financial Reports</h1>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 mb-6">
                {['Balance Sheet', 'Profit & Loss', 'Trial Balance'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-3 font-medium text-sm focus:outline-none ${activeTab === tab
                                ? 'border-b-2 border-blue-500 text-blue-600'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Filters */}
            <div className="bg-gray-50 p-4 rounded mb-6 flex items-center space-x-4">
                <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Date Range</label>
                    <select className="border border-gray-300 rounded px-3 py-1 text-sm">
                        <option>This Month</option>
                        <option>Last Month</option>
                        <option>This Financial Year</option>
                        <option>Custom</option>
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Compare With</label>
                    <select className="border border-gray-300 rounded px-3 py-1 text-sm">
                        <option>None</option>
                        <option>Previous Period</option>
                        <option>Same Period Last Year</option>
                    </select>
                </div>
                <div className="flex-1 text-right">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium">Update</button>
                </div>
            </div>

            {/* Report Content */}
            <div className="border border-gray-200 rounded p-8 min-h-[400px]">
                <div className="text-center mb-8">
                    <h2 className="text-xl font-bold text-gray-800">My Business</h2>
                    <h3 className="text-lg text-gray-600">{activeTab}</h3>
                    <p className="text-sm text-gray-500">As at 31 March 2026</p>
                </div>

                {activeTab === 'Balance Sheet' && (
                    <div className="space-y-6">
                        <div className="flex justify-between border-b pb-1 font-bold">
                            <span>Assets</span>
                            <span>31 Mar 2026</span>
                        </div>
                        <div className="pl-4 space-y-2">
                            <div className="flex justify-between">
                                <span>Business Bank Account</span>
                                <span>12,450.00</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Business Savings</span>
                                <span>55,000.00</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Accounts Receivable</span>
                                <span>4,250.00</span>
                            </div>
                        </div>
                        <div className="flex justify-between font-bold border-t pt-2">
                            <span>Total Assets</span>
                            <span>71,700.00</span>
                        </div>
                    </div>
                )}

                {activeTab === 'Profit & Loss' && (
                    <div className="space-y-6">
                        <div className="flex justify-between border-b pb-1 font-bold">
                            <span>Income</span>
                            <span>YTD</span>
                        </div>
                        <div className="pl-4 space-y-2">
                            <div className="flex justify-between">
                                <span>Sales</span>
                                <span>24,500.00</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Services</span>
                                <span>15,000.00</span>
                            </div>
                        </div>
                        <div className="flex justify-between font-bold border-t pt-2">
                            <span>Total Income</span>
                            <span>39,500.00</span>
                        </div>
                    </div>
                )}

                {activeTab === 'Trial Balance' && (
                    <table className="min-w-full">
                        <thead>
                            <tr className="border-b">
                                <th className="text-left py-2">Account</th>
                                <th className="text-right py-2">Debit</th>
                                <th className="text-right py-2">Credit</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-100">
                                <td className="py-2">Sales</td>
                                <td></td>
                                <td className="text-right">24,500.00</td>
                            </tr>
                            <tr className="border-b border-gray-100">
                                <td className="py-2">Bank</td>
                                <td className="text-right">12,450.00</td>
                                <td></td>
                            </tr>
                        </tbody>
                    </table>
                )}

            </div>

            <div className="mt-6 text-right">
                <button className="text-blue-500 text-sm hover:underline mr-4">Print</button>
                <button className="text-blue-500 text-sm hover:underline">Export to PDF</button>
            </div>
        </div>
    );
};
