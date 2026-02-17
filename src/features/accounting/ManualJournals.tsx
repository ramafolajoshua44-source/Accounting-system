import React, { useState } from 'react';

export const ManualJournals = () => {
    const [lines, setLines] = useState([{ id: 1 }, { id: 2 }]);

    return (
        <div className="bg-white rounded shadow-sm border border-gray-200 p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-6">New Manual Journal</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Narration</label>
                    <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 text-sm" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input type="date" className="w-full border border-gray-300 rounded px-3 py-2 text-sm" />
                </div>
            </div>

            <div className="border rounded border-gray-300 overflow-hidden mb-6">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Description</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase w-48">Account</th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase w-32">Tax Type</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase w-32">Debit</th>
                            <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase w-32">Credit</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {lines.map((line) => (
                            <tr key={line.id}>
                                <td className="px-4 py-2">
                                    <input type="text" className="w-full border-none focus:ring-0 p-0 text-sm" placeholder="Description..." />
                                </td>
                                <td className="px-4 py-2">
                                    <select className="w-full border-none focus:ring-0 p-0 text-sm bg-transparent">
                                        <option value="">Select Account...</option>
                                        <option value="200">200 - Sales</option>
                                        <option value="300">300 - Advertising</option>
                                    </select>
                                </td>
                                <td className="px-4 py-2 text-sm text-gray-500">GST on Inc</td>
                                <td className="px-4 py-2">
                                    <input type="text" className="w-full border border-gray-300 rounded px-2 py-1 text-right text-sm" placeholder="0.00" />
                                </td>
                                <td className="px-4 py-2">
                                    <input type="text" className="w-full border border-gray-300 rounded px-2 py-1 text-right text-sm" placeholder="0.00" />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot className="bg-gray-50 font-bold">
                        <tr>
                            <td colSpan={3} className="px-4 py-3 text-right text-gray-700">Total</td>
                            <td className="px-4 py-3 text-right text-gray-700">0.00</td>
                            <td className="px-4 py-3 text-right text-gray-700">0.00</td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            <div className="flex justify-between">
                <button
                    onClick={() => setLines([...lines, { id: Date.now() }])}
                    className="text-blue-500 text-sm hover:underline"
                >
                    Add new line
                </button>
                <div className="space-x-2">
                    <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded text-sm font-medium hover:bg-gray-300">Save as Draft</button>
                    <button className="px-4 py-2 bg-green-500 text-white rounded text-sm font-medium hover:bg-green-600">Post</button>
                </div>
            </div>
        </div>
    );
};
