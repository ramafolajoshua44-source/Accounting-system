import React, { useState } from 'react';

export const AccountsList = () => {
    const [activeTab, setActiveTab] = useState('All');

    const tabs = ['All', 'Assets', 'Liabilities', 'Equity', 'Expenses', 'Revenue'];

    return (
        <div className="bg-white rounded shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">Chart of Accounts</h1>

                <div className="flex justify-between items-center">
                    <div className="flex space-x-1 bg-gray-100 p-1 rounded">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-2 rounded text-sm font-medium ${activeTab === tab
                                        ? 'bg-white text-blue-600 shadow'
                                        : 'text-gray-600 hover:text-gray-800'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                    <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded shadow text-sm font-medium">
                        Add Account
                    </button>
                </div>
            </div>

            <div className="p-4 bg-gray-50 border-b border-gray-200">
                <input
                    type="text"
                    placeholder="Search accounts..."
                    className="w-full max-w-md border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                />
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tax Rate</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">YTD</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {/* Rows based on activeTab (mock logic) */}
                        <tr>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">090</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600 cursor-pointer">Business Bank Account</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Bank</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">No GST</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">12,450.00</td>
                        </tr>
                        <tr>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">200</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600 cursor-pointer">Sales</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Revenue</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">GST on Income</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">54,230.00</td>
                        </tr>
                        <tr>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">300</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600 cursor-pointer">Advertising</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Expense</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">GST on Expenses</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">1,200.00</td>
                        </tr>
                        <tr>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">310</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600 cursor-pointer">Cost of Goods Sold</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Expense</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">GST on Expenses</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">23,500.00</td>
                        </tr>
                        <tr>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">800</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600 cursor-pointer">Accounts Payable</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Liability</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">No GST</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">4,500.00</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};
