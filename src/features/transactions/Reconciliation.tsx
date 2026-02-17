import React, { useState } from 'react';

type Transaction = {
    id: string;
    date: string;
    payee: string;
    reference: string;
    amount: number; // positive for received, negative for spent
    match?: MockMatch;
};

type MockMatch = {
    name: string;
    date: string;
    amount: number;
};

export const Reconciliation = () => {
    const [transactions, setTransactions] = useState<Transaction[]>([
        { id: '1', date: '17 Feb', payee: 'Ridgeway University', reference: 'Inv-001', amount: 2500.00, match: { name: 'Ridgeway University', date: '12 Feb', amount: 2500.00 } },
        { id: '2', date: '16 Feb', payee: 'City Limousines', reference: 'Travel', amount: -150.00 },
        { id: '3', date: '15 Feb', payee: 'Truxton Property', reference: 'Rent', amount: -1200.00, match: { name: 'Truxton', date: '1 Feb', amount: -1200.00 } },
        { id: '4', date: '14 Feb', payee: 'Gateway Motors', reference: 'Repair', amount: -85.50 },
    ]);

    const handleReconcile = (id: string) => {
        setTransactions(transactions.filter(t => t.id !== id));
    };

    return (
        <div className="bg-white rounded shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                <h2 className="font-bold text-gray-700">Reconcile Business Bank Account</h2>
                <div className="text-sm text-gray-500">
                    Statement Balance: <span className="font-bold text-gray-800">12,450.00</span>
                </div>
            </div>

            <div className="divide-y divide-gray-200">
                {transactions.map(t => (
                    <div key={t.id} className="flex flex-col md:flex-row min-h-[100px]">

                        {/* Left: Bank Statement Line */}
                        <div className="w-full md:w-1/2 p-4 bg-white hover:bg-gray-50 transition-colors border-r border-gray-100">
                            <div className="flex justify-between font-medium">
                                <span className="text-gray-800">{t.date}</span>
                                <span className={t.amount > 0 ? "text-green-600" : "text-gray-800"}>
                                    {t.amount.toFixed(2)}
                                </span>
                            </div>
                            <div className="font-bold text-gray-700 mt-1">{t.payee}</div>
                            <div className="text-sm text-gray-500">{t.reference}</div>
                        </div>

                        {/* Right: Match / Create */}
                        <div className="w-full md:w-1/2 p-2 bg-gray-100 flex items-center justify-center">

                            {t.match ? (
                                /* Match Found State */
                                <div className="w-full bg-green-50 border border-green-200 rounded p-2 flex justify-between items-center h-full">
                                    <div className="flex-1 px-2">
                                        <div className="text-xs font-bold text-green-700 uppercase mb-1">Match found</div>
                                        <div className="font-medium text-gray-800">{t.match.name}</div>
                                        <div className="text-sm text-gray-500">{t.match.date}</div>
                                    </div>
                                    <div className="w-24 flex flex-col items-center border-l border-green-200 pl-2">
                                        <button
                                            onClick={() => handleReconcile(t.id)}
                                            className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded shadow-sm mb-1"
                                        >
                                            OK
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                /* No Match - Create/Find Tabs */
                                <div className="w-full bg-white border border-gray-300 rounded h-full flex flex-col">
                                    <div className="flex border-b border-gray-200 text-sm">
                                        <button className="flex-1 py-2 font-medium text-blue-600 border-b-2 border-blue-600 bg-white">Match</button>
                                        <button className="flex-1 py-2 font-medium text-gray-500 hover:bg-gray-50">Create</button>
                                        <button className="flex-1 py-2 font-medium text-gray-500 hover:bg-gray-50">Transfer</button>
                                        <button className="flex-1 py-2 font-medium text-gray-500 hover:bg-gray-50">Discuss</button>
                                    </div>
                                    <div className="p-3 flex-1 flex flex-col justify-center">
                                        <input
                                            type="text"
                                            placeholder="Search by name or reference..."
                                            className="w-full border border-gray-300 rounded px-2 py-1 text-sm mb-2"
                                        />
                                        <div className="text-center">
                                            <button className="text-blue-500 text-sm hover:underline">Find & Match</button>
                                        </div>
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                ))}

                {transactions.length === 0 && (
                    <div className="p-12 text-center text-gray-500">
                        <svg className="w-16 h-16 mx-auto text-green-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <h3 className="text-xl font-bold text-gray-800">Great Job!</h3>
                        <p>You've reconciled all transactions.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
