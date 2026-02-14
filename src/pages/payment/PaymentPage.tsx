import React, { useState } from 'react';
import { WalletOverview } from '../../components/payment/WalletOverview';
import { TransactionItem } from '../../components/payment/TransactionItem';
import { FundingRoundCard } from '../../components/payment/FundingRoundCard';
import { Card } from '../../components/ui/Card';
import { mockWallet, mockFundingRounds } from '../../data/payments';
import { Wallet, Transaction, FundingRound } from '../../types/payment';
import { 
  CreditCard, 
  Wallet as WalletIcon,
  TrendingUp,
  History,
  PieChart,
  ArrowDownLeft,
  ArrowUpRight,
  Send,
  X,
  Check,
  AlertCircle,
  Plus,
  DollarSign,
  BarChart3,
  Clock
} from 'lucide-react';

export const PaymentPage: React.FC = () => {
  const [wallet, setWallet] = useState<Wallet>(mockWallet);
  const [fundingRounds] = useState<FundingRound[]>(mockFundingRounds);
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'funding'>('overview');
  const [showModal, setShowModal] = useState<'deposit' | 'withdraw' | 'transfer' | null>(null);
  const [formData, setFormData] = useState({ amount: '', recipient: '', description: '' });

  // Quick amount presets
  const quickAmounts = [100, 500, 1000, 5000];

  const handleDeposit = () => {
    if (formData.amount) {
      const amount = parseFloat(formData.amount);
      const newTxn: Transaction = {
        id: 'txn-' + Date.now(),
        type: 'deposit',
        amount,
        currency: 'USD',
        sender: 'Bank Account',
        receiver: 'You',
        status: 'completed',
        timestamp: new Date().toISOString(),
        description: 'Deposit from bank account',
      };
      setWallet({
        ...wallet,
        balance: wallet.balance + amount,
        transactions: [newTxn, ...wallet.transactions],
      });
      setShowModal(null);
      setFormData({ amount: '', recipient: '', description: '' });
    }
  };

  const handleWithdraw = () => {
    if (formData.amount) {
      const amount = parseFloat(formData.amount);
      if (amount <= wallet.balance) {
        const newTxn: Transaction = {
          id: 'txn-' + Date.now(),
          type: 'withdraw',
          amount,
          currency: 'USD',
          sender: 'You',
          receiver: 'Bank Account',
          status: 'pending',
          timestamp: new Date().toISOString(),
          description: 'Withdrawal request',
        };
        setWallet({
          ...wallet,
          balance: wallet.balance - amount,
          transactions: [newTxn, ...wallet.transactions],
        });
        setShowModal(null);
        setFormData({ amount: '', recipient: '', description: '' });
      }
    }
  };

  const handleTransfer = () => {
    if (formData.amount && formData.recipient) {
      const amount = parseFloat(formData.amount);
      if (amount <= wallet.balance) {
        const newTxn: Transaction = {
          id: 'txn-' + Date.now(),
          type: 'transfer',
          amount,
          currency: 'USD',
          sender: 'You',
          receiver: formData.recipient,
          status: 'completed',
          timestamp: new Date().toISOString(),
          description: formData.description || 'Transfer',
        };
        setWallet({
          ...wallet,
          balance: wallet.balance - amount,
          transactions: [newTxn, ...wallet.transactions],
        });
        setShowModal(null);
        setFormData({ amount: '', recipient: '', description: '' });
      }
    }
  };

  const handleInvest = (roundId: string, amount: number) => {
    if (amount <= wallet.balance) {
      const newTxn: Transaction = {
        id: 'txn-' + Date.now(),
        type: 'funding',
        amount,
        currency: 'USD',
        sender: 'You',
        receiver: 'Tech Startup Inc',
        status: 'completed',
        timestamp: new Date().toISOString(),
        description: 'Investment in Series A Round',
        relatedDealId: roundId,
      };
      setWallet({
        ...wallet,
        balance: wallet.balance - amount,
        transactions: [newTxn, ...wallet.transactions],
      });
    }
  };

  const getMonthlyStats = () => {
    const thisMonth = new Date().getMonth();
    const monthlyTransactions = wallet.transactions.filter(t => 
      new Date(t.timestamp).getMonth() === thisMonth
    );
    const totalIn = monthlyTransactions
      .filter(t => t.type === 'deposit' || t.type === 'funding')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalOut = monthlyTransactions
      .filter(t => t.type === 'withdraw' || t.type === 'transfer' || t.type === 'payment')
      .reduce((sum, t) => sum + t.amount, 0);
    return { totalIn, totalOut, net: totalIn - totalOut };
  };

  const monthlyStats = getMonthlyStats();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-50 to-indigo-50/30 p-6">
      
      {/* Hero Section - Updated to match previous modules (indigo/purple gradient) */}
      <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-950 shadow-2xl">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-grid-16"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent"></div>
        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
        
        <div className="relative px-8 py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl"></div>
                <div className="relative w-20 h-20 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/30 flex items-center justify-center shadow-2xl">
                  <CreditCard size={36} className="text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
                  Payment & Wallet
                </h1>
                <div className="flex items-center gap-4 text-indigo-200">
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse"></span>
                    <span className="font-medium">${wallet.balance.toLocaleString()} balance</span>
                  </span>
                  <span className="w-1 h-1 bg-indigo-400/50 rounded-full"></span>
                  <span className="flex items-center gap-2">
                    <History size={14} className="text-indigo-300" />
                    <span className="font-medium">{wallet.transactions.length} transactions</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards - Keeping emerald for money stats (this is fine) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <Card className="p-5 bg-gradient-to-br from-white to-emerald-50/50 border border-emerald-100/50 shadow-xl hover:shadow-2xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">Total Balance</p>
              <p className="text-2xl font-bold text-slate-900">${wallet.balance.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
              <WalletIcon size={24} className="text-white" />
            </div>
          </div>
          <div className="mt-3 text-xs text-emerald-600 flex items-center gap-1">
            <TrendingUp size={12} />
            +2.5% from last month
          </div>
        </Card>

        <Card className="p-5 bg-gradient-to-br from-white to-blue-50/50 border border-blue-100/50 shadow-xl hover:shadow-2xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">Monthly Income</p>
              <p className="text-2xl font-bold text-blue-700">+${monthlyStats.totalIn.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
              <ArrowDownLeft size={24} className="text-white" />
            </div>
          </div>
          <div className="mt-3 text-xs text-blue-600">
            {wallet.transactions.filter(t => t.type === 'deposit').length} deposits this month
          </div>
        </Card>

        <Card className="p-5 bg-gradient-to-br from-white to-amber-50/50 border border-amber-100/50 shadow-xl hover:shadow-2xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">Monthly Expenses</p>
              <p className="text-2xl font-bold text-amber-700">-${monthlyStats.totalOut.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
              <ArrowUpRight size={24} className="text-white" />
            </div>
          </div>
          <div className="mt-3 text-xs text-amber-600">
            {wallet.transactions.filter(t => t.type === 'withdraw' || t.type === 'transfer').length} withdrawals
          </div>
        </Card>

        <Card className="p-5 bg-gradient-to-br from-white to-purple-50/50 border border-purple-100/50 shadow-xl hover:shadow-2xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">Active Investments</p>
              <p className="text-2xl font-bold text-purple-700">{fundingRounds.length}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
              <BarChart3 size={24} className="text-white" />
            </div>
          </div>
          <div className="mt-3 text-xs text-purple-600">
            ${fundingRounds.reduce((sum, r) => sum + r.raisedAmount, 0).toLocaleString()} total raised
          </div>
        </Card>
      </div>

      {/* Quick Actions - Keeping colored buttons (this is good for UX) */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <button
          onClick={() => setShowModal('deposit')}
          className="group relative bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition"></div>
          <div className="relative flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
              <ArrowDownLeft size={28} />
            </div>
            <div className="text-left">
              <p className="text-2xl font-bold">Deposit</p>
              <p className="text-sm text-emerald-100">Add money to wallet</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => setShowModal('withdraw')}
          className="group relative bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition"></div>
          <div className="relative flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
              <ArrowUpRight size={28} />
            </div>
            <div className="text-left">
              <p className="text-2xl font-bold">Withdraw</p>
              <p className="text-sm text-amber-100">Move to bank</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => setShowModal('transfer')}
          className="group relative bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition"></div>
          <div className="relative flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
              <Send size={28} />
            </div>
            <div className="text-left">
              <p className="text-2xl font-bold">Transfer</p>
              <p className="text-sm text-blue-100">Send to others</p>
            </div>
          </div>
        </button>
      </div>

      {/* Tabs - Updated to match indigo theme */}
      <div className="flex items-center gap-2 bg-white/80 backdrop-blur rounded-2xl p-1 mb-6 shadow-lg border border-slate-200">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
            activeTab === 'overview'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <WalletIcon size={18} />
          Overview
        </button>
        <button
          onClick={() => setActiveTab('transactions')}
          className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
            activeTab === 'transactions'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <History size={18} />
          Transactions
        </button>
        <button
          onClick={() => setActiveTab('funding')}
          className={`flex-1 px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
            activeTab === 'funding'
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <TrendingUp size={18} />
          Funding Rounds
        </button>
      </div>

      {/* Tab Content - Rest remains the same */}
      {activeTab === 'overview' && (
        <WalletOverview
          wallet={wallet}
          onDeposit={() => setShowModal('deposit')}
          onWithdraw={() => setShowModal('withdraw')}
          onTransfer={() => setShowModal('transfer')}
        />
      )}

      {activeTab === 'transactions' && (
        <Card className="p-6 bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <History size={20} className="text-indigo-600" />
              Transaction History
            </h2>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 text-sm bg-slate-100 rounded-lg hover:bg-slate-200 transition flex items-center gap-1">
                <Clock size={14} />
                This Month
              </button>
            </div>
          </div>
          <div className="divide-y divide-slate-200">
            {wallet.transactions.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <History size={28} className="text-slate-400" />
                </div>
                <p className="text-slate-900 font-medium mb-1">No transactions yet</p>
                <p className="text-sm text-slate-500">Make a deposit or transfer to get started</p>
              </div>
            ) : (
              wallet.transactions.map((txn) => (
                <TransactionItem key={txn.id} transaction={txn} />
              ))
            )}
          </div>
        </Card>
      )}

      {activeTab === 'funding' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fundingRounds.map((round) => (
              <FundingRoundCard
                key={round.id}
                round={round}
                onInvest={handleInvest}
              />
            ))}
          </div>
        </div>
      )}

      {/* Modal - Keeping colored based on action (good for UX) */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            
            {/* Modal Header */}
            <div className={`relative px-6 py-5 ${
              showModal === 'deposit' ? 'bg-gradient-to-r from-emerald-600 to-teal-600' :
              showModal === 'withdraw' ? 'bg-gradient-to-r from-amber-600 to-orange-600' :
              'bg-gradient-to-r from-blue-600 to-cyan-600'
            }`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
              <div className="flex items-start justify-between relative">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                    {showModal === 'deposit' && <ArrowDownLeft size={24} className="text-white" />}
                    {showModal === 'withdraw' && <ArrowUpRight size={24} className="text-white" />}
                    {showModal === 'transfer' && <Send size={24} className="text-white" />}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white capitalize">
                      {showModal} Funds
                    </h2>
                    <p className="text-sm text-white/80 mt-0.5">
                      {showModal === 'deposit' && 'Add money to your wallet'}
                      {showModal === 'withdraw' && 'Move money to your bank'}
                      {showModal === 'transfer' && 'Send money to someone'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowModal(null);
                    setFormData({ amount: '', recipient: '', description: '' });
                  }}
                  className="w-8 h-8 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center hover:bg-white/30 transition"
                >
                  <X size={18} className="text-white" />
                </button>
              </div>
            </div>

            {/* Modal Body - Rest remains the same */}
            <div className="p-6">
              
              {/* Quick Amount Presets */}
              {showModal !== 'transfer' && (
                <div className="mb-4">
                  <p className="text-sm font-medium text-slate-700 mb-2">Quick Amounts</p>
                  <div className="flex gap-2">
                    {quickAmounts.map((amt) => (
                      <button
                        key={amt}
                        onClick={() => setFormData({ ...formData, amount: amt.toString() })}
                        className="flex-1 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-medium text-slate-700 transition"
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Amount Input */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Amount (USD)
                </label>
                <div className="relative">
                  <DollarSign size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    placeholder="0.00"
                    className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Transfer Fields */}
              {showModal === 'transfer' && (
                <>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Recipient
                    </label>
                    <input
                      type="text"
                      value={formData.recipient}
                      onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
                      placeholder="Enter email or username"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Description (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="What is this for?"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                </>
              )}

              {/* Deposit Account Select */}
              {showModal === 'deposit' && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    From Account
                  </label>
                  <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    {wallet.accounts.map((acc) => (
                      <option key={acc.id}>{acc.accountName} (•••• {acc.accountNumber.slice(-4)})</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Balance Info */}
              {showModal !== 'deposit' && (
                <div className="mb-6 p-3 bg-amber-50 rounded-xl border border-amber-200">
                  <div className="flex items-center gap-2 text-sm text-amber-800">
                    <AlertCircle size={16} />
                    <span>Available balance: ${wallet.balance.toLocaleString()}</span>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowModal(null);
                    setFormData({ amount: '', recipient: '', description: '' });
                  }}
                  className="flex-1 px-4 py-3 bg-slate-200 text-slate-700 rounded-xl hover:bg-slate-300 transition font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (showModal === 'deposit') handleDeposit();
                    else if (showModal === 'withdraw') handleWithdraw();
                    else if (showModal === 'transfer') handleTransfer();
                  }}
                  className={`flex-1 px-4 py-3 rounded-xl text-white font-medium flex items-center justify-center gap-2 transition ${
                    showModal === 'deposit' ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700' :
                    showModal === 'withdraw' ? 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700' :
                    'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700'
                  }`}
                >
                  <Check size={18} />
                  Confirm {showModal}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out forwards;
        }
        .bg-grid-white {
          background-image: url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='16' height='16' fill='none'/%3E%3Cpath d='M0 0H16V16H0V0Z' fill='white' fill-opacity='0.05'/%3E%3C/svg%3E");
        }
        .bg-grid-16 {
          background-size: 16px 16px;
        }
      `}</style>
    </div>
  );
};