import React from 'react';
import { MeetingRequest } from '../../types/calendar';
import { Clock, CheckCircle, XCircle, AlertCircle, Calendar, User } from 'lucide-react';
import { Badge } from '../ui/Badge';

interface MeetingRequestCardProps {
  request: MeetingRequest;
  initiatorName: string;
  initiatorCompany?: string;
  onAccept?: (requestId: string) => void;
  onDecline?: (requestId: string) => void;
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'accepted':
      return <CheckCircle className="text-green-600" size={20} />;
    case 'declined':
      return <XCircle className="text-red-600" size={20} />;
    default:
      return <AlertCircle className="text-amber-600" size={20} />;
  }
};

const getStatusBadgeVariant = (status: string) => {
  switch (status) {
    case 'accepted':
      return 'success';
    case 'declined':
      return 'error';
    default:
      return 'warning';
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case 'accepted':
      return 'Accepted';
    case 'declined':
      return 'Declined';
    default:
      return 'Pending';
  }
};

export const MeetingRequestCard: React.FC<MeetingRequestCardProps> = ({
  request,
  initiatorName,
  initiatorCompany,
  onAccept,
  onDecline,
}) => {
  const proposedDate = new Date(request.proposedTime);
  const isPending = request.status === 'pending';

  const formatDate = (date: Date) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return `Today at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return `Tomorrow at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden">
      {/* Header with gradient based on status */}
      <div className={`px-4 py-3 ${
        request.status === 'pending' ? 'bg-amber-50 border-b border-amber-200' :
        request.status === 'accepted' ? 'bg-emerald-50 border-b border-emerald-200' :
        'bg-gray-50 border-b border-gray-200'
      }`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              request.status === 'pending' ? 'bg-amber-100' :
              request.status === 'accepted' ? 'bg-emerald-100' :
              'bg-gray-100'
            }`}>
              <User size={16} className={
                request.status === 'pending' ? 'text-amber-700' :
                request.status === 'accepted' ? 'text-emerald-700' :
                'text-gray-700'
              } />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">
                {initiatorName}
                {initiatorCompany && (
                  <span className="text-sm font-normal text-gray-500 ml-2">
                    • {initiatorCompany}
                  </span>
                )}
              </h4>
              <p className="text-xs text-gray-500 mt-0.5">Sent you a meeting request</p>
            </div>
          </div>
          <Badge variant={getStatusBadgeVariant(request.status)}>
            {getStatusText(request.status)}
          </Badge>
        </div>
      </div>

      {/* Meeting Details */}
      <div className="p-4">
        <div className="mb-3">
          <p className="text-sm text-gray-800 font-medium mb-1">Meeting Purpose</p>
          <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-100">
            "{request.reason}"
          </p>
        </div>

        <div className="flex items-center gap-3 text-sm text-gray-700 mb-4">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-indigo-600" />
            <span>{formatDate(proposedDate)}</span>
          </div>
          <span className="text-gray-300">|</span>
          <div className="flex items-center gap-1.5">
            <Clock size={14} className="text-indigo-600" />
            <span>{request.duration} minutes</span>
          </div>
        </div>

        {/* Action Buttons */}
        {isPending && (
          <div className="flex gap-3 mt-4">
            <button
              onClick={() => onAccept?.(request.id)}
              className="flex-1 px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl hover:from-emerald-700 hover:to-teal-700 transition font-medium text-sm shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <CheckCircle size={16} />
              Accept & Schedule
            </button>
            <button
              onClick={() => onDecline?.(request.id)}
              className="flex-1 px-4 py-2.5 bg-gradient-to-r from-rose-600 to-red-600 text-white rounded-xl hover:from-rose-700 hover:to-red-700 transition font-medium text-sm shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <XCircle size={16} />
              Decline
            </button>
          </div>
        )}

        {!isPending && (
          <div className={`mt-2 text-xs text-center py-2 px-3 rounded-lg ${
            request.status === 'accepted' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-50 text-gray-500'
          }`}>
            {request.status === 'accepted' 
              ? '✓ This meeting has been confirmed and added to your calendar'
              : '✗ This meeting request has been declined'
            }
          </div>
        )}
      </div>
    </div>
  );
};