import React from 'react';
import { Transaction } from '../../types/payment';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  ArrowRight, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Wallet,
  CreditCard,
  TrendingUp
} from 'lucide-react';

interface TransactionItemProps {
  transaction: Transaction;
}

const getTransactionIcon = (type: string) => {
  switch (type) {
    case 'deposit':
      return <ArrowDownLeft size={20} className="text-emerald-600" />;
    case 'withdraw':
      return <ArrowUpRight size={20} className="text-amber-600" />;
    case 'transfer':
      return <ArrowRight size={20} className="text-blue-600" />;
    case 'funding':
      return <TrendingUp size={20} className="text-purple-600" />;
    case 'payment':
      return <CreditCard size={20} className="text-orange-600" />;
    default:
      return <Wallet size={20} className="text-slate-600" />;
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'completed':
      return <CheckCircle size={14} className="text-emerald-600" />;
    case 'pending':
      return <Clock size={14} className="text-amber-600" />;
    case 'failed':
      return <AlertCircle size={14} className="text-red-600" />;
    default:
      return null;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'pending':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'failed':
      return 'bg-red-100 text-red-800 border-red-200';
    default:
      return 'bg-slate-100 text-slate-800 border-slate-200';
  }
};

const getIconBgColor = (type: string) => {
  switch (type) {
    case 'deposit':
      return 'bg-emerald-100';
    case 'withdraw':
      return 'bg-amber-100';
    case 'transfer':
      return 'bg-blue-100';
    case 'funding':
      return 'bg-purple-100';
    case 'payment':
      return 'bg-orange-100';
    default:
      return 'bg-slate-100';
  }
};

export const TransactionItem: React.FC<TransactionItemProps> = ({ transaction }) => {
  const isIncoming = transaction.type === 'deposit' || transaction.type === 'funding';
  const amountColor = isIncoming ? 'text-emerald-700' : 'text-slate-900';

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="group relative flex items-center justify-between p-4 hover:bg-gradient-to-r hover:from-emerald-50/50 hover:to-transparent transition-all duration-300">
      
      {/* Left Section - Icon & Details */}
      <div className="flex items-center gap-4 flex-1">
        <div className={`relative w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${getIconBgColor(transaction.type)}`}>
          {getTransactionIcon(transaction.type)}
          {transaction.status === 'pending' && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-500 rounded-full border-2 border-white"></span>
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="font-semibold text-slate-900 group-hover:text-emerald-700 transition">
              {transaction.description || transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
            </p>
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(transaction.status)}`}>
              {getStatusIcon(transaction.status)}
              {transaction.status}
            </span>
          </div>
          
          <div className="flex items-center gap-2 mt-1">
            <p className="text-sm text-slate-600">
              {transaction.sender} → {transaction.receiver}
            </p>
            <span className="text-xs text-slate-400">•</span>
            <p className="text-xs text-slate-500">
              {formatDate(transaction.timestamp)} at {formatTime(transaction.timestamp)}
            </p>
          </div>
        </div>
      </div>

      {/* Right Section - Amount */}
      <div className="text-right ml-4">
        <p className={`text-lg font-bold ${amountColor}`}>
          {isIncoming ? '+' : '-'}${transaction.amount.toLocaleString()}
        </p>
        <p className="text-xs text-slate-500 mt-1">
          {transaction.currency}
        </p>
      </div>
    </div>
  );
};