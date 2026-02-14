import React, { useState } from 'react';
import { DocumentChamber } from '../../types/documents';
import { 
  FileText, 
  Download, 
  Eye, 
  Trash2, 
  Pen, 
  Star, 
  StarOff,
  CheckCircle,
  AlertCircle,
  Clock,
  Share2,
  MoreVertical
} from 'lucide-react';

interface DocumentCardProps {
  document: DocumentChamber;
  onView?: (doc: DocumentChamber) => void;
  onSign?: (doc: DocumentChamber) => void;
  onDelete?: (docId: string) => void;
  onDownload?: (docId: string) => void;
  onStar?: () => void;
  isStarred?: boolean;
  viewMode?: 'grid' | 'list';
}

export const DocumentCard: React.FC<DocumentCardProps> = ({
  document,
  onView,
  onSign,
  onDelete,
  onDownload,
  onStar,
  isStarred = false,
  viewMode = 'grid',
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const canSign = document.status !== 'signed';

  const getStatusIcon = () => {
    switch(document.status) {
      case 'signed':
        return <CheckCircle size={16} className="text-emerald-600" />;
      case 'in-review':
        return <AlertCircle size={16} className="text-amber-600" />;
      default:
        return <Clock size={16} className="text-blue-600" />;
    }
  };

  const getStatusColor = () => {
    switch(document.status) {
      case 'signed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'in-review':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const getFileIconColor = () => {
    switch(document.type) {
      case 'pdf':
        return 'bg-red-100 text-red-600';
      case 'docx':
        return 'bg-blue-100 text-blue-600';
      case 'xlsx':
        return 'bg-emerald-100 text-emerald-600';
      default:
        return 'bg-slate-100 text-slate-600';
    }
  };

  if (viewMode === 'list') {
    return (
      <tr className="hover:bg-indigo-50/50 transition-colors group">
        <td className="px-6 py-4">
          <div className="flex items-center gap-3">
            <button onClick={onStar} className="text-slate-400 hover:text-amber-500 transition">
              {isStarred ? (
                <Star size={16} className="text-amber-500 fill-amber-500" />
              ) : (
                <StarOff size={16} />
              )}
            </button>
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getFileIconColor()}`}>
              <FileText size={20} />
            </div>
            <div>
              <p className="font-medium text-slate-900 group-hover:text-indigo-700 transition">
                {document.name}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                {document.size} • {document.lastModified}
              </p>
            </div>
          </div>
        </td>
        <td className="px-6 py-4">
          <div className="flex items-center gap-1.5">
            {getStatusIcon()}
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusColor()}`}>
              {document.status.charAt(0).toUpperCase() + document.status.slice(1)}
            </span>
          </div>
        </td>
        <td className="px-6 py-4">
          <div className="flex items-center justify-end gap-2">
            {canSign && (
              <button
                onClick={() => onSign?.(document)}
                className="px-3 py-1.5 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition text-xs font-medium flex items-center gap-1.5 shadow-sm"
              >
                <Pen size={14} />
                Sign
              </button>
            )}
            
            {/* Actions Menu */}
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-1.5 hover:bg-slate-200 rounded-lg transition"
              >
                <MoreVertical size={16} className="text-slate-600" />
              </button>
              
              {showMenu && (
                <>
                  <div 
                    className="fixed inset-0 z-10"
                    onClick={() => setShowMenu(false)}
                  />
                  <div className="absolute right-0 mt-1 w-48 bg-white rounded-xl shadow-xl border border-slate-200 py-1 z-20">
                    <button
                      onClick={() => {
                        onView?.(document);
                        setShowMenu(false);
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 flex items-center gap-2"
                    >
                      <Eye size={16} />
                      View
                    </button>
                    <button
                      onClick={() => {
                        onDownload?.(document.id);
                        setShowMenu(false);
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 flex items-center gap-2"
                    >
                      <Download size={16} />
                      Download
                    </button>
                    <button
                      onClick={() => {
                        onDelete?.(document.id);
                        setShowMenu(false);
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </td>
      </tr>
    );
  }

  return (
    <div className="bg-white/90 backdrop-blur rounded-2xl p-5 border border-slate-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 flex flex-col h-full relative">
      
      {/* Star Button */}
      <button
        onClick={onStar}
        className="absolute top-4 right-4 p-1.5 hover:bg-slate-100 rounded-lg transition z-10"
      >
        {isStarred ? (
          <Star size={18} className="text-amber-500 fill-amber-500" />
        ) : (
          <StarOff size={18} className="text-slate-400 hover:text-amber-500" />
        )}
      </button>

      {/* File Icon and Name */}
      <div className="flex items-start gap-3 mb-3">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm flex-shrink-0 ${getFileIconColor()}`}>
          <FileText size={24} />
        </div>
        <div className="flex-1 min-w-0 pr-8">
          <h3 className="font-medium text-slate-900 hover:text-indigo-700 transition line-clamp-1 mb-0.5">
            {document.name}
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <span>{document.size}</span>
            <span>•</span>
            <span>{document.lastModified}</span>
          </div>
        </div>
      </div>

      {/* Status Badge */}
      <div className="flex items-center gap-2 mb-3">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor()}`}>
          {getStatusIcon()}
          {document.status.charAt(0).toUpperCase() + document.status.slice(1)}
        </span>
        {document.shared && (
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-slate-100 text-slate-700 rounded-full text-xs border border-slate-200">
            <Share2 size={10} />
            Shared
          </span>
        )}
      </div>

      {/* Signatures Preview */}
      {document.signatories && document.signatories.length > 0 && (
        <div className="mb-3 p-2.5 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200">
          <p className="text-xs font-medium text-emerald-800 mb-1.5 flex items-center gap-1">
            <CheckCircle size={12} />
            Signed by {document.signatories.length}
          </p>
          <div className="space-y-1">
            {document.signatories.slice(0, 1).map((sig, idx) => (
              <p key={idx} className="text-xs text-emerald-700 flex items-center gap-1">
                <span className="w-1 h-1 bg-emerald-500 rounded-full"></span>
                {sig.signerName} • {new Date(sig.signedAt).toLocaleDateString()}
              </p>
            ))}
            {document.signatories.length > 1 && (
              <p className="text-xs text-emerald-700">
                +{document.signatories.length - 1} more
              </p>
            )}
          </div>
        </div>
      )}

      {/* Spacer */}
      <div className="flex-1"></div>

      {/* Action Buttons - ONLY SIGN BUTTON VISIBLE, others in menu */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
        {/* Sign Button - Prominently displayed */}
        {canSign ? (
          <button
            onClick={() => onSign?.(document)}
            className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition text-sm font-medium flex items-center gap-1.5 shadow-md"
          >
            <Pen size={16} />
            Sign Document
          </button>
        ) : (
          <div className="text-xs text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg flex items-center gap-1.5 border border-emerald-200">
            <CheckCircle size={14} />
            Signed
          </div>
        )}

        {/* Actions Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 hover:bg-slate-100 rounded-lg transition flex items-center gap-1 text-slate-600"
          >
            <MoreVertical size={18} />
          </button>
          
          {showMenu && (
            <>
              <div 
                className="fixed inset-0 z-10"
                onClick={() => setShowMenu(false)}
              />
              <div className="absolute right-0 bottom-0 mb-2 w-48 bg-white rounded-xl shadow-xl border border-slate-200 py-1 z-20">
                <button
                  onClick={() => {
                    onView?.(document);
                    setShowMenu(false);
                  }}
                  className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 flex items-center gap-2"
                >
                  <Eye size={16} />
                  View
                </button>
                <button
                  onClick={() => {
                    onDownload?.(document.id);
                    setShowMenu(false);
                  }}
                  className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 flex items-center gap-2"
                >
                  <Download size={16} />
                  Download
                </button>
                <div className="border-t border-slate-100 my-1"></div>
                <button
                  onClick={() => {
                    onDelete?.(document.id);
                    setShowMenu(false);
                  }}
                  className="w-full px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};