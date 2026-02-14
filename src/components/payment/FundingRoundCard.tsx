import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { FundingRound } from '../../types/payment';
import { 
  TrendingUp, 
  Users, 
  Target, 
  AlertCircle,
  Clock,
  CheckCircle,
  ArrowRight,
  DollarSign,
  Calendar,
  BarChart3,
  Zap
} from 'lucide-react';

interface FundingRoundCardProps {
  round: FundingRound;
  onInvest?: (roundId: string, amount: number) => void;
}

export const FundingRoundCard: React.FC<FundingRoundCardProps> = ({
  round,
  onInvest,
}) => {
  const [investAmount, setInvestAmount] = useState('');
  const [showInvestForm, setShowInvestForm] = useState(false);

  const progressPercentage = (round.raisedAmount / round.targetAmount) * 100;
  const remaining = round.targetAmount - round.raisedAmount;
  const daysLeft = Math.ceil(
    (new Date(round.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  );

  const handleInvest = () => {
    if (investAmount && parseFloat(investAmount) > 0) {
      onInvest?.(round.id, parseFloat(investAmount));
      setInvestAmount('');
      setShowInvestForm(false);
    }
  };

  // Suggested investment amounts
  const suggestedAmounts = [1000, 5000, 10000, 25000];

  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-white to-slate-50/50 rounded-2xl border border-slate-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300">
      
      {/* Header Gradient */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-pink-600"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-600/5 to-pink-600/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
      
      <div className="relative p-6">
        
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 group-hover:text-purple-700 transition">
              Series A Funding Round
            </h3>
            <div className="flex items-center gap-3 mt-1">
              <div className="flex items-center gap-1.5 text-sm text-slate-600">
                <Calendar size={14} />
                <span>Closes in {daysLeft} days</span>
              </div>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <div className="flex items-center gap-1.5 text-sm text-slate-600">
                <Users size={14} />
                <span>{round.investors.length} investors</span>
              </div>
            </div>
          </div>
          <div className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold shadow-lg">
            ${round.targetAmount.toLocaleString()}
          </div>
        </div>

        {/* Progress Section */}
        <div className="mb-6">
          <div className="flex items-end justify-between mb-2">
            <div>
              <p className="text-sm font-medium text-slate-600">Raised</p>
              <p className="text-2xl font-bold text-purple-700">
                ${round.raisedAmount.toLocaleString()}
              </p>
            </div>
            <p className="text-sm text-slate-600">
              {Math.round(progressPercentage)}% of target
            </p>
          </div>
          
          {/* Progress Bar */}
          <div className="relative w-full h-4 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            />
          </div>
          
          <p className="text-sm text-slate-600 mt-3 flex items-center gap-1">
            <Target size={14} className="text-purple-600" />
            ${remaining.toLocaleString()} remaining to reach goal
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-gradient-to-br from-slate-50 to-white rounded-xl border border-slate-200">
            <div className="flex items-center gap-2 text-slate-600 mb-2">
              <Users size={16} />
              <span className="text-xs font-medium">Investors</span>
            </div>
            <p className="text-2xl font-bold text-slate-900">{round.investors.length}</p>
            <p className="text-xs text-emerald-600 mt-1">+3 this week</p>
          </div>
          
          <div className="p-4 bg-gradient-to-br from-slate-50 to-white rounded-xl border border-slate-200">
            <div className="flex items-center gap-2 text-slate-600 mb-2">
              <BarChart3 size={16} />
              <span className="text-xs font-medium">Avg Investment</span>
            </div>
            <p className="text-2xl font-bold text-slate-900">
              ${(round.raisedAmount / round.investors.length).toLocaleString('en-US', {
                maximumFractionDigits: 0,
              })}
            </p>
            <p className="text-xs text-slate-500 mt-1">per investor</p>
          </div>
        </div>

        {/* Recent Investors */}
        {round.investors.length > 0 && (
          <div className="mb-6">
            <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <Zap size={16} className="text-purple-600" />
              Recent Investors
            </h4>
            <div className="space-y-2">
              {round.investors.slice(0, 3).map((investor) => (
                <div
                  key={investor.id}
                  className="flex items-center justify-between p-3 bg-gradient-to-r from-slate-50 to-white rounded-xl border border-slate-200 hover:border-purple-200 transition"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Users size={14} className="text-purple-700" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{investor.investorName}</p>
                      <p className="text-xs text-slate-500">
                        {new Date(investor.timestamp).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-purple-700">
                    ${investor.amount.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Invest Section */}
        {!showInvestForm ? (
          <button
            onClick={() => setShowInvestForm(true)}
            className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition shadow-lg hover:shadow-xl font-medium flex items-center justify-center gap-2 group"
          >
            Invest Now
            <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
          </button>
        ) : (
          <div className="p-5 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border-2 border-purple-200 animate-fadeIn">
            
            {/* Suggested Amounts */}
            <div className="mb-4">
              <p className="text-sm font-medium text-purple-900 mb-2">Quick Invest</p>
              <div className="flex gap-2">
                {suggestedAmounts.map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setInvestAmount(amt.toString())}
                    className="flex-1 px-3 py-2 bg-white hover:bg-purple-100 rounded-lg text-sm font-medium text-purple-700 border border-purple-200 transition"
                  >
                    ${amt.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            {/* Amount Input */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-purple-900 mb-2">
                Investment Amount
              </label>
              <div className="relative">
                <DollarSign size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-500" />
                <input
                  type="number"
                  value={investAmount}
                  onChange={(e) => setInvestAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full pl-8 pr-4 py-3 bg-white border border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  min="0"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={handleInvest}
                disabled={!investAmount || parseFloat(investAmount) <= 0}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Investment
              </button>
              <button
                onClick={() => {
                  setShowInvestForm(false);
                  setInvestAmount('');
                }}
                className="flex-1 px-4 py-3 bg-slate-200 text-slate-700 rounded-xl hover:bg-slate-300 transition"
              >
                Cancel
              </button>
            </div>

            {/* Investment Info */}
            <p className="text-xs text-purple-700 mt-3 flex items-center gap-1">
              <AlertCircle size={12} />
              Minimum investment: $100
            </p>
          </div>
        )}

        {/* Footer Note */}
        {!showInvestForm && (
          <p className="text-xs text-slate-500 text-center mt-4">
            *Investments are subject to terms and conditions
          </p>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </Card>
  );
};