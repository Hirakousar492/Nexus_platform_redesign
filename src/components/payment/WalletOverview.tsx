import React from 'react';
import { Wallet } from '../../types/payment';
import { Card } from '../ui/Card';
import { 
  CreditCard, 
  Wallet as WalletIcon,
  ArrowUpRight,
  ArrowDownLeft,
  Send,
  Plus,
  MoreHorizontal,
  CheckCircle,
  Clock
} from 'lucide-react';

interface WalletOverviewProps {
  wallet: Wallet;
  onDeposit?: () => void;
  onWithdraw?: () => void;
  onTransfer?: () => void;
}

export const WalletOverview: React.FC<WalletOverviewProps> = ({
  wallet,
  onDeposit,
  onWithdraw,
  onTransfer,
}) => {
  const recentTransactions = wallet.transactions.slice(0, 5);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return `Today at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } else if (date.toDateString() === yesterday.toDateString()) {
      return `Yesterday at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Main Balance Card - UPDATED to Indigo/Purple Gradient */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 shadow-2xl">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-grid-16"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl -ml-20 -mb-20"></div>
        
        <div className="relative px-8 py-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/30">
                <WalletIcon size={24} className="text-white" />
              </div>
              <div>
                <p className="text-sm text-indigo-100">Total Balance</p>
                <p className="text-3xl font-bold text-white">${wallet.balance.toLocaleString()}</p>
              </div>
            </div>
            <div className="px-4 py-2 bg-white/20 backdrop-blur-xl rounded-xl border border-white/30">
              <p className="text-xs text-white/80">Wallet ID</p>
              <p className="text-sm font-mono text-white">{wallet.id.slice(0, 8)}</p>
            </div>
          </div>

          {/* Quick Actions - Keeping colored for UX */}
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={onDeposit}
              className="group relative bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-xl py-4 px-3 border border-white/30 transition-all duration-300"
            >
              <ArrowDownLeft size={20} className="text-white mx-auto mb-2 group-hover:scale-110 transition" />
              <span className="text-sm font-medium text-white">Deposit</span>
            </button>
            <button
              onClick={onWithdraw}
              className="group relative bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-xl py-4 px-3 border border-white/30 transition-all duration-300"
            >
              <ArrowUpRight size={20} className="text-white mx-auto mb-2 group-hover:scale-110 transition" />
              <span className="text-sm font-medium text-white">Withdraw</span>
            </button>
            <button
              onClick={onTransfer}
              className="group relative bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-xl py-4 px-3 border border-white/30 transition-all duration-300"
            >
              <Send size={20} className="text-white mx-auto mb-2 group-hover:scale-110 transition" />
              <span className="text-sm font-medium text-white">Transfer</span>
            </button>
          </div>
        </div>
      </div>

      {/* Payment Methods - No change */}
      <Card className="p-6 bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <CreditCard size={20} className="text-indigo-600" />
            Payment Methods
          </h3>
          <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">
            <Plus size={16} />
            Add New
          </button>
        </div>

        <div className="space-y-3">
          {wallet.accounts.map((account) => (
            <div
              key={account.id}
              className={`group relative p-4 rounded-xl border-2 transition-all ${
                account.isDefault
                  ? 'border-indigo-500 bg-indigo-50/50'
                  : 'border-slate-200 hover:border-indigo-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    account.type === 'visa' ? 'bg-blue-100' :
                    account.type === 'mastercard' ? 'bg-orange-100' :
                    'bg-slate-100'
                  }`}>
                    <CreditCard size={20} className={
                      account.type === 'visa' ? 'text-blue-600' :
                      account.type === 'mastercard' ? 'text-orange-600' :
                      'text-slate-600'
                    } />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{account.accountName}</p>
                    <p className="text-sm text-slate-500">
                      {account.accountNumber}
                      {account.expiryDate && ` • Expires ${account.expiryDate}`}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {account.isDefault && (
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-medium border border-indigo-200">
                      Default
                    </span>
                  )}
                  <button className="p-2 hover:bg-slate-200 rounded-lg transition opacity-0 group-hover:opacity-100">
                    <MoreHorizontal size={16} className="text-slate-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Transactions Preview - No change */}
      <Card className="p-6 bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <WalletIcon size={20} className="text-indigo-600" />
            Recent Transactions
          </h3>
          <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
            View All
          </button>
        </div>

        {recentTransactions.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-3">
              <WalletIcon size={20} className="text-slate-400" />
            </div>
            <p className="text-sm text-slate-600">No transactions yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentTransactions.map((txn) => (
              <div
                key={txn.id}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-indigo-50/50 transition group"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    txn.type === 'deposit' ? 'bg-emerald-100' :
                    txn.type === 'withdraw' ? 'bg-amber-100' :
                    txn.type === 'transfer' ? 'bg-blue-100' :
                    'bg-purple-100'
                  }`}>
                    {txn.type === 'deposit' && <ArrowDownLeft size={18} className="text-emerald-700" />}
                    {txn.type === 'withdraw' && <ArrowUpRight size={18} className="text-amber-700" />}
                    {txn.type === 'transfer' && <Send size={18} className="text-blue-700" />}
                    {txn.type === 'funding' && <WalletIcon size={18} className="text-purple-700" />}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 group-hover:text-indigo-700 transition">
                      {txn.description || txn.type.charAt(0).toUpperCase() + txn.type.slice(1)}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-xs text-slate-500">{formatDate(txn.timestamp)}</p>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${
                        txn.status === 'completed' ? 'bg-emerald-100 text-emerald-800' :
                        txn.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {txn.status === 'completed' && <CheckCircle size={10} />}
                        {txn.status === 'pending' && <Clock size={10} />}
                        {txn.status}
                      </span>
                    </div>
                  </div>
                </div>
                <p className={`font-bold ${
                  txn.type === 'deposit' || txn.type === 'funding' ? 'text-emerald-700' : 'text-slate-900'
                }`}>
                  {txn.type === 'deposit' || txn.type === 'funding' ? '+' : '-'}${txn.amount.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};