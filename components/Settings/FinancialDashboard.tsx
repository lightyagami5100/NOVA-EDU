import { FC, useContext, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { v4 as uuidv4 } from 'uuid';
import {
  IconBrandWhatsapp,
  IconCashBanknote,
  IconCheck,
  IconDownload,
  IconPlus,
  IconPrinter,
  IconReceipt,
  IconSearch,
  IconTrash,
  IconTrendingDown,
  IconTrendingUp,
  IconUsers,
  IconX,
} from '@tabler/icons-react';
import HomeContext from '@/pages/api/home/home.context';
import { Transaction } from '@/types/finance';
import { CLASS_SECTIONS, FeeStatus } from '@/data/attendanceData';
import { useCampusData } from '@/hooks/useCampusData';
import { CampusStudent } from '@/utils/app/campusStore';
import { getWhatsAppFeeReminder } from '@/utils/app/whatsapp';
import { useScrollContainer } from '@/hooks/useScrollEffects';
import { AnimatedNumber, BackToTopButton } from '@/components/Common/ScrollEffects';

export const FinancialDashboard: FC = () => {
  const { state: homeState, dispatch: homeDispatch } = useContext(HomeContext);
  const { store, updateStudentFee, pushActivity } = useCampusData();
  const { containerRef, showBackToTop, scrollToTop } = useScrollContainer();

  const [activeTab, setActiveTab] = useState<'challans' | 'ledger'>('challans');
  const [transactions, setTransactions] = useState<Transaction[]>(homeState.financialData || []);
  const [challanClass, setChallanClass] = useState<string>('all');
  const [challanStatus, setChallanStatus] = useState<'all' | FeeStatus>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [challanPreviewStudent, setChallanPreviewStudent] = useState<CampusStudent | null>(null);

  // Ledger form state
  const [newAmount, setNewAmount] = useState<string>('');
  const [newCategory, setNewCategory] = useState<string>('Monthly Tuition Fee');
  const [newType, setNewType] = useState<'income' | 'expense'>('income');
  const [studentRollNo, setStudentRollNo] = useState<string>('');
  const [studentName, setStudentName] = useState<string>('');

  useEffect(() => {
    setTransactions(homeState.financialData || []);
  }, [homeState.financialData]);

  const saveTransactions = (updated: Transaction[]) => {
    setTransactions(updated);
    homeDispatch({ field: 'financialData', value: updated });
    localStorage.setItem('financialData', JSON.stringify(updated));
  };

  const handleAddTransaction = () => {
    const parsedAmount = parseFloat(newAmount);
    if (!newCategory || isNaN(parsedAmount) || parsedAmount <= 0) {
      toast.error('Please enter a valid positive PKR amount.');
      return;
    }
    const description =
      newType === 'income' && (studentName || studentRollNo)
        ? `Student: ${studentName || 'Student'} (${studentRollNo || 'N/A'})`
        : 'Campus Operational Entry';

    const newItem: Transaction = {
      id: uuidv4(),
      date: new Date().toISOString().split('T')[0],
      category: newCategory,
      amount: parsedAmount,
      type: newType,
      description,
    };
    saveTransactions([...transactions, newItem]);
    setNewAmount('');
    setStudentName('');
    setStudentRollNo('');
    toast.success('Ledger entry recorded');
  };

  const handleDelete = (id: string) => {
    saveTransactions(transactions.filter((t) => t.id !== id));
    toast.success('Ledger entry removed');
  };

  const handleCollectStudentFee = (st: CampusStudent) => {
    const due = Math.max(0, st.monthlyFee - st.feePaidAmount);
    if (due <= 0 && st.feeStatus === 'Paid') return;

    const amountCollected = due > 0 ? due : st.monthlyFee;
    updateStudentFee(st.id, 'Paid', st.monthlyFee);

    const newEntry: Transaction = {
      id: uuidv4(),
      date: new Date().toISOString().split('T')[0],
      category: 'Monthly Tuition Fee',
      amount: amountCollected,
      type: 'income',
      description: `Student: ${st.name} (${st.rollNo}, ${st.classId})`,
    };
    saveTransactions([...transactions, newEntry]);
    pushActivity({
      actor: 'Accounts Office',
      initials: 'AC',
      roleOrDept: `Collected Rs. ${amountCollected.toLocaleString()} from ${st.name} (${st.rollNo})`,
      summary: 'Fee Challan Cleared',
      badgeText: 'Paid',
      badgeTone: 'emerald',
      targetWorkspace: 'finance',
    });
    toast.success(`Collected PKR ${amountCollected.toLocaleString()} for ${st.name}`);
  };

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return store.students.filter((st) => {
      if (challanClass !== 'all' && st.classId !== challanClass) return false;
      if (challanStatus !== 'all' && st.feeStatus !== challanStatus) return false;
      if (!q) return true;
      return (
        st.name.toLowerCase().includes(q) ||
        st.rollNo.toLowerCase().includes(q) ||
        st.fatherName.toLowerCase().includes(q)
      );
    });
  }, [store.students, challanClass, challanStatus, searchQuery]);

  // Financial aggregates (cleanly separated from personal settings)
  const rosterCollected = store.students.reduce((acc, s) => acc + s.feePaidAmount, 0);
  const rosterReceivable = store.students.reduce(
    (acc, s) => acc + Math.max(0, s.monthlyFee - s.feePaidAmount),
    0
  );
  const ledgerIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);
  const totalIncome = ledgerIncome + rosterCollected;
  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);
  const netBalance = totalIncome - totalExpense;

  const schoolFeeCategories = [
    'Monthly Tuition Fee',
    'FBISE Board Registration Fee',
    'Science Lab Reagents & Equipment',
    'Computer Lab Hardware & Electricity',
    'Library & Textbook Fund',
    'Faculty Honorariums & Salaries',
    'Campus Facility & Utilities',
    'Sports & Annual Exhibition Fund',
  ];

  const handleExportLedgerCSV = () => {
    const header = ['Date', 'Type', 'Category', 'Description', 'AmountPKR'];
    const rows = transactions.map((t) =>
      [t.date, t.type, `"${t.category}"`, `"${(t.description || '').replace(/"/g, '""')}"`, t.amount].join(',')
    );
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nova-campus-ledger-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      ref={containerRef}
      className="flex flex-col h-full w-full apple-canvas p-4 md:p-8 pb-32 overflow-y-auto"
    >
      <div className="max-w-6xl mx-auto w-full space-y-6">
        {/* Toolbar */}
        <div className="no-print apple-glass p-5 md:p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="apple-glass-pill px-2.5 py-0.5 text-emerald-600 dark:text-emerald-300 text-xs font-medium">
                Accounts &amp; Treasury
              </span>
              <span className="text-xs text-slate-500 dark:text-white/40 font-mono">
                {homeState.schoolName}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Campus Fee Challans &amp; Treasury Hub
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportLedgerCSV}
              className="apple-btn-secondary px-3.5 py-2 text-xs"
            >
              <IconDownload className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="apple-btn-primary px-4 py-2 text-xs"
            >
              <IconPrinter className="w-4 h-4" />
              <span>Print Statement</span>
            </button>
          </div>
        </div>

        {/* Summary Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="apple-tile-mint p-5">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs font-mono text-emerald-700 dark:text-emerald-300 font-bold uppercase">
                Total Collected
              </span>
              <IconTrendingUp className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
              <AnimatedNumber value={totalIncome} prefix="Rs. " />
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">Tuition &amp; ledger inflows</div>
          </div>

          <div className="apple-tile-amber p-5">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs font-mono text-amber-700 dark:text-amber-300 font-bold uppercase">
                Pending Receivables
              </span>
              <IconUsers className="w-5 h-5 text-amber-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
              <AnimatedNumber value={rosterReceivable} prefix="Rs. " />
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">
              {store.students.filter((s) => s.feeStatus === 'Pending' || s.feeStatus === 'Partial').length} fee challans due
            </div>
          </div>

          <div className="apple-tile-rose p-5">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs font-mono text-rose-700 dark:text-rose-300 font-bold uppercase">
                Disbursements
              </span>
              <IconTrendingDown className="w-5 h-5 text-rose-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
              <AnimatedNumber value={totalExpense} prefix="Rs. " />
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">Lab, utilities &amp; salaries</div>
          </div>

          <div className="apple-tile-blue p-5">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs font-mono text-blue-700 dark:text-blue-300 font-bold uppercase">
                Net Treasury
              </span>
              <IconCashBanknote className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono">
              <AnimatedNumber value={netBalance} prefix="Rs. " />
            </div>
            <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">Audited campus balance</div>
          </div>
        </div>

        {/* Mode Segmented Control */}
        <div className="no-print apple-segmented-control inline-flex items-center p-1 gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('challans')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold ${
              activeTab === 'challans' ? 'apple-segmented-active' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            Student Fee Challans ({store.students.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('ledger')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold ${
              activeTab === 'ledger' ? 'apple-segmented-active' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            Institutional Expense &amp; Income Ledger ({transactions.length})
          </button>
        </div>

        {/* TAB 1: STUDENT FEE CHALLANS */}
        {activeTab === 'challans' && (
          <div className="apple-glass-card p-5 space-y-4">
            <div className="no-print flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={challanClass}
                  onChange={(e) => setChallanClass(e.target.value)}
                  className="apple-input py-1.5 px-3 text-xs"
                >
                  <option value="all">All Classes</option>
                  {CLASS_SECTIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <select
                  value={challanStatus}
                  onChange={(e) => setChallanStatus(e.target.value as any)}
                  className="apple-input py-1.5 px-3 text-xs"
                >
                  <option value="all">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Partial">Partial</option>
                  <option value="Paid">Paid</option>
                  <option value="Scholarship">Scholarship</option>
                </select>
              </div>
              <div className="relative w-full sm:w-64">
                <IconSearch className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search student or roll..."
                  className="apple-input w-full pl-9 py-1.5 text-xs"
                />
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-white/10">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100/80 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 uppercase font-semibold">
                  <tr>
                    <th className="p-3">Roll &amp; Class</th>
                    <th className="p-3">Student</th>
                    <th className="p-3">Monthly Fee</th>
                    <th className="p-3">Paid / Balance</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right no-print">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06]">
                  {filteredStudents.map((st) => {
                    const due = Math.max(0, st.monthlyFee - st.feePaidAmount);
                    const badgeClass =
                      st.feeStatus === 'Paid' || st.feeStatus === 'Scholarship'
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/20'
                        : st.feeStatus === 'Partial'
                        ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/20'
                        : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/20';

                    return (
                      <tr key={st.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
                        <td className="p-3 font-mono font-bold text-sky-700 dark:text-sky-300">
                          {st.rollNo} <span className="text-slate-400 font-normal">({st.classId})</span>
                        </td>
                        <td className="p-3">
                          <div className="font-semibold text-slate-900 dark:text-white">{st.name}</div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">S/O {st.fatherName}</div>
                        </td>
                        <td className="p-3 font-mono tabular-nums">Rs. {st.monthlyFee.toLocaleString()}</td>
                        <td className="p-3 font-mono tabular-nums">
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                            Rs. {st.feePaidAmount.toLocaleString()}
                          </span>
                          {due > 0 && (
                            <span className="text-rose-600 dark:text-rose-400 ml-1.5">
                              (Due: {due.toLocaleString()})
                            </span>
                          )}
                        </td>
                        <td className="p-3">
                          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badgeClass}`}>
                            {st.feeStatus}
                          </span>
                        </td>
                        <td className="p-3 text-right no-print">
                          <div className="inline-flex items-center gap-1.5">
                            {due > 0 && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleCollectStudentFee(st)}
                                  className="px-2.5 py-1 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold inline-flex items-center gap-1"
                                >
                                  <IconCheck className="w-3.5 h-3.5" />
                                  <span>Collect</span>
                                </button>
                                <a
                                  href={getWhatsAppFeeReminder(
                                    st.name,
                                    st.rollNo,
                                    st.classId,
                                    due,
                                    st.feeMonth,
                                    homeState.schoolName,
                                    st.parentPhone,
                                    store.toggles.autoWhatsAppAlerts
                                  )}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-1.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25"
                                  title="Send WhatsApp Fee Reminder"
                                >
                                  <IconBrandWhatsapp className="w-3.5 h-3.5" />
                                </a>
                              </>
                            )}
                            <button
                              type="button"
                              onClick={() => setChallanPreviewStudent(st)}
                              className="px-2.5 py-1 rounded-full apple-glass-pill text-[11px] font-semibold"
                            >
                              Challan
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: INSTITUTIONAL LEDGER */}
        {activeTab === 'ledger' && (
          <div className="space-y-6">
            <div className="no-print apple-glass-card p-6 space-y-4">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <IconReceipt className="w-5 h-5 text-sky-500" />
                <span>Record Fee Collection or Campus Expense</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                <div>
                  <label className="text-xs text-slate-500 dark:text-white/50 block mb-1">Transaction Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as 'income' | 'expense')}
                    className="w-full p-2.5 apple-input text-xs"
                  >
                    <option value="income">Fee Collection (Income)</option>
                    <option value="expense">Campus Expense (Disbursement)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-500 dark:text-white/50 block mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full p-2.5 apple-input text-xs"
                  >
                    {schoolFeeCategories.map((cat, idx) => (
                      <option key={idx} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {newType === 'income' && (
                  <>
                    <div>
                      <label className="text-xs text-slate-500 dark:text-white/50 block mb-1">Student Roll No</label>
                      <input
                        type="text"
                        placeholder="e.g. 9A-101"
                        value={studentRollNo}
                        onChange={(e) => setStudentRollNo(e.target.value)}
                        className="w-full p-2.5 apple-input text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-slate-500 dark:text-white/50 block mb-1">Student Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Muhammad Abdullah"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        className="w-full p-2.5 apple-input text-xs"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="text-xs text-slate-500 dark:text-white/50 block mb-1">Amount (PKR)</label>
                  <input
                    type="number"
                    min="1"
                    placeholder="5500"
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                    className="w-full p-2.5 apple-input text-xs font-mono tabular-nums"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button type="button" onClick={handleAddTransaction} className="apple-btn-brand">
                  <IconPlus className="w-4 h-4" />
                  <span>Record Entry in Ledger</span>
                </button>
              </div>
            </div>

            <div className="printable-document apple-glass-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  Campus Financial Ledger
                </h3>
                <span className="text-xs text-slate-500 dark:text-white/40 font-mono tabular-nums">
                  {transactions.length} Records
                </span>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-white/[0.08]">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100/70 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 uppercase tracking-wider font-medium">
                    <tr>
                      <th className="p-3.5">Date</th>
                      <th className="p-3.5">Category</th>
                      <th className="p-3.5">Details</th>
                      <th className="p-3.5">Type</th>
                      <th className="p-3.5">Amount (PKR)</th>
                      <th className="p-3.5 no-print text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70 dark:divide-white/[0.06] text-slate-800 dark:text-slate-200">
                    {transactions.length > 0 ? (
                      transactions
                        .slice()
                        .reverse()
                        .map((transaction) => (
                          <tr key={transaction.id}>
                            <td className="p-3.5 font-mono text-slate-500 dark:text-slate-400">{transaction.date}</td>
                            <td className="p-3.5 font-semibold text-slate-900 dark:text-white">{transaction.category}</td>
                            <td className="p-3.5 text-slate-500 dark:text-slate-400">{transaction.description || 'General'}</td>
                            <td className="p-3.5">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium border ${
                                  transaction.type === 'income'
                                    ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20'
                                    : 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20'
                                }`}
                              >
                                {transaction.type === 'income' ? 'Fee Inflow' : 'Disbursement'}
                              </span>
                            </td>
                            <td
                              className={`p-3.5 font-mono font-bold tabular-nums ${
                                transaction.type === 'income'
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-rose-600 dark:text-rose-400'
                              }`}
                            >
                              {transaction.type === 'income' ? '+' : '-'} Rs. {transaction.amount.toLocaleString()}
                            </td>
                            <td className="p-3.5 no-print text-right">
                              <button
                                type="button"
                                onClick={() => handleDelete(transaction.id)}
                                className="p-1 rounded text-slate-400 hover:text-rose-600"
                              >
                                <IconTrash className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-slate-400">
                          No manual ledger entries yet. Collect a student fee or record an expense above.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* PRINTABLE FEE CHALLAN VOUCHER MODAL */}
      {challanPreviewStudent && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setChallanPreviewStudent(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="printable-document bg-white text-black rounded-2xl max-w-xl w-full p-7 space-y-4 border-2 border-black shadow-2xl"
          >
            <div className="flex justify-between items-start border-b-2 border-black pb-3">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-gray-600">
                  OFFICIAL TUITION FEE CHALLAN — STUDENT &amp; ACCOUNTS COPY
                </div>
                <h3 className="text-lg font-black uppercase">{homeState.schoolName}</h3>
              </div>
              <button type="button" onClick={() => setChallanPreviewStudent(null)} className="no-print p-1 rounded bg-gray-100">
                <IconX className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs border border-black p-3 bg-gray-50">
              <div><strong>Student:</strong> {challanPreviewStudent.name}</div>
              <div><strong>Roll No:</strong> {challanPreviewStudent.rollNo}</div>
              <div><strong>Father Name:</strong> {challanPreviewStudent.fatherName}</div>
              <div><strong>Class:</strong> {challanPreviewStudent.classId}</div>
              <div><strong>Billing Period:</strong> {challanPreviewStudent.feeMonth}</div>
              <div><strong>Status:</strong> {challanPreviewStudent.feeStatus}</div>
            </div>

            <table className="w-full border-collapse border border-black text-xs">
              <thead>
                <tr className="bg-gray-200 font-bold">
                  <th className="border border-black p-2 text-left">Particulars</th>
                  <th className="border border-black p-2 text-right">Amount (PKR)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-black p-2">Monthly Tuition &amp; Lab Fee</td>
                  <td className="border border-black p-2 text-right font-mono">
                    {challanPreviewStudent.monthlyFee.toLocaleString()}
                  </td>
                </tr>
                <tr>
                  <td className="border border-black p-2">Amount Received</td>
                  <td className="border border-black p-2 text-right font-mono">
                    {challanPreviewStudent.feePaidAmount.toLocaleString()}
                  </td>
                </tr>
                <tr className="font-black bg-gray-100">
                  <td className="border border-black p-2">Net Balance Payable</td>
                  <td className="border border-black p-2 text-right font-mono">
                    PKR {Math.max(0, challanPreviewStudent.monthlyFee - challanPreviewStudent.feePaidAmount).toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="no-print flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => window.print()} className="apple-btn-primary px-4 py-2 text-xs">
                <IconPrinter className="w-4 h-4" />
                <span>Print Challan</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <BackToTopButton visible={showBackToTop} onClick={scrollToTop} />
    </div>
  );
};
export default FinancialDashboard;
