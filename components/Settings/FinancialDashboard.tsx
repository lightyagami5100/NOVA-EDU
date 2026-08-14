import { FC, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'next-i18next';
import HomeContext from '@/pages/api/home/home.context';
import { getSettings } from '@/utils/app/settings';
import { Transaction } from '@/types/finance';
import { v4 as uuidv4 } from 'uuid';

interface Props { }

export const FinancialDashboard: FC<Props> = () => {
    const { t } = useTranslation('settings');
    const { state: homeState, dispatch: homeDispatch } = useContext(HomeContext);
    const settings = getSettings();
    const [transactions, setTransactions] = useState<Transaction[]>(homeState.financialData || []);

    // Form state
    const [newAmount, setNewAmount] = useState<string>('');
    const [newCategory, setNewCategory] = useState<string>('');
    const [newType, setNewType] = useState<'income' | 'expense'>('expense');

    useEffect(() => {
        setTransactions(homeState.financialData || []);
    }, [homeState.financialData]);

    const handleAddTransaction = () => {
        if (!newAmount || !newCategory) return;
        const newItem: Transaction = {
            id: uuidv4(),
            date: new Date().toISOString().split('T')[0],
            category: newCategory,
            amount: parseFloat(newAmount),
            type: newType,
            description: '',
        };
        const updated = [...transactions, newItem];
        setTransactions(updated);
        homeDispatch({ field: 'financialData', value: updated });
        localStorage.setItem('financialData', JSON.stringify(updated));
        setNewAmount('');
        setNewCategory('');
    };

    const handleDelete = (id: string) => {
        const updated = transactions.filter(t => t.id !== id);
        setTransactions(updated);
        homeDispatch({ field: 'financialData', value: updated });
        localStorage.setItem('financialData', JSON.stringify(updated));
    };

    const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0) + (settings.monthlyIncome || 0);
    const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const remaining = totalIncome - totalExpense;

    return (
        <div className="flex flex-col h-full w-full bg-gradient-to-b from-[#0e1728] to-[#0b1220] p-4 md:p-8 overflow-y-auto">
            <div className="max-w-5xl mx-auto w-full space-y-8">

                {/* Header */}
                <div className="flex justify-between items-center pb-6 border-b border-primary-500/20">
                    <div>
                        <h2 className="text-3xl font-header font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-500 text-glow">
                            {t('Financial Dashboard')}
                        </h2>
                        <p className="text-gray-400 font-mono text-sm mt-1">REAL-TIME WEALTH TRACKING</p>
                    </div>
                    <button
                        onClick={() => homeDispatch({ field: 'showDashboard', value: false })}
                        className="px-4 py-2 rounded-lg border border-primary-500/30 text-primary-400 hover:bg-primary-500/10 transition-colors"
                    >
                        Close Dashboard
                    </button>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <svg className="w-16 h-16 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" /></svg>
                        </div>
                        <div className="text-sm font-mono text-green-400 mb-1">TOTAL INCOME</div>
                        <div className="text-3xl font-bold text-white text-glow">${totalIncome.toFixed(2)}</div>
                    </div>

                    <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <svg className="w-16 h-16 text-red-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" /></svg>
                        </div>
                        <div className="text-sm font-mono text-red-400 mb-1">TOTAL EXPENSES</div>
                        <div className="text-3xl font-bold text-white">${totalExpense.toFixed(2)}</div>
                    </div>

                    <div className={`glass-panel p-6 rounded-2xl relative overflow-hidden group border ${remaining >= 0 ? 'border-primary-500/30' : 'border-red-500/30'}`}>
                        <div className="text-sm font-mono text-primary-400 mb-1">NET BALANCE</div>
                        <div className={`text-3xl font-bold text-glow ${remaining >= 0 ? 'text-primary-400' : 'text-red-400'}`}>${remaining.toFixed(2)}</div>
                    </div>
                </div>

                {/* Add Transaction */}
                <div className="glass-panel p-6 rounded-2xl">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <span className="w-1 h-6 bg-primary-500 rounded-full"></span>
                        LOG TRANSACTION
                    </h3>
                    <div className="flex flex-col md:flex-row gap-4">
                        <select
                            value={newType}
                            onChange={(e) => setNewType(e.target.value as 'income' | 'expense')}
                            className="p-3 rounded-xl bg-[#020617]/50 border border-white/10 text-white focus:border-primary-500 focus:outline-none"
                        >
                            <option value="expense">Expense</option>
                            <option value="income">Income</option>
                        </select>
                        <input
                            type="text"
                            placeholder="Category (e.g. Food)"
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                            className="flex-1 p-3 rounded-xl bg-[#020617]/50 border border-white/10 text-white focus:border-primary-500 focus:outline-none placeholder-gray-600"
                        />
                        <input
                            type="number"
                            placeholder="Amount"
                            value={newAmount}
                            onChange={(e) => setNewAmount(e.target.value)}
                            className="w-full md:w-32 p-3 rounded-xl bg-[#020617]/50 border border-white/10 text-white focus:border-primary-500 focus:outline-none placeholder-gray-600"
                        />
                        <button
                            onClick={handleAddTransaction}
                            className="px-6 py-3 bg-primary-600 hover:bg-primary-500 text-black font-bold rounded-xl transition-all shadow-lg shadow-primary-500/20"
                        >
                            ADD ENTRY
                        </button>
                    </div>
                </div>

                {/* Recent Transactions List */}
                <div className="glass-panel p-6 rounded-2xl">
                    <h3 className="text-lg font-bold text-white mb-4">RECENT ACTIVITY</h3>
                    <div className="overflow-hidden rounded-xl border border-white/5">
                        <table className="min-w-full divide-y divide-white/10">
                            <thead className="bg-white/5">
                                <tr>
                                    <th className="py-4 pl-4 text-left text-xs font-mono text-gray-400 uppercase tracking-wider">Date</th>
                                    <th className="px-3 py-4 text-left text-xs font-mono text-gray-400 uppercase tracking-wider">Category</th>
                                    <th className="px-3 py-4 text-left text-xs font-mono text-gray-400 uppercase tracking-wider">Type</th>
                                    <th className="px-3 py-4 text-left text-xs font-mono text-gray-400 uppercase tracking-wider">Amount</th>
                                    <th className="relative py-4 pl-3 pr-4"><span className="sr-only">Delete</span></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 bg-transparent">
                                {transactions.slice().reverse().map((transaction) => (
                                    <tr key={transaction.id} className="hover:bg-white/5 transition-colors">
                                        <td className="whitespace-nowrap py-4 pl-4 text-sm text-gray-300">{transaction.date}</td>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">{transaction.category}</td>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${transaction.type === 'income' ? 'bg-green-900/50 text-green-400' : 'bg-red-900/50 text-red-400'}`}>
                                                {transaction.type}
                                            </span>
                                        </td>
                                        <td className={`whitespace-nowrap px-3 py-4 text-sm font-bold ${transaction.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                                            ${transaction.amount.toFixed(2)}
                                        </td>
                                        <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm">
                                            <button onClick={() => handleDelete(transaction.id)} className="text-gray-500 hover:text-red-400 transition-colors">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                                </svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
};
