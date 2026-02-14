import React, { useRef, useState } from 'react';
import { Trash2, Check, Pen, X, RotateCcw, Download } from 'lucide-react';

interface SignaturePadProps {
  signerName: string;
  onSave?: (signatureData: string) => void;
  onCancel?: () => void;
  readonly?: boolean;
  existingSignature?: string;
}

export const SignaturePad: React.FC<SignaturePadProps> = ({
  signerName,
  onSave,
  onCancel,
  readonly = false,
  existingSignature,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas && existingSignature && readonly) {
      const ctx = canvas.getContext('2d');
      const img = new Image();
      img.onload = () => {
        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
        setHasSignature(true);
      };
      img.src = existingSignature;
    }
  }, [existingSignature, readonly]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (readonly) return;
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    
    ctx?.beginPath();
    ctx?.moveTo(x, y);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#1e293b';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || readonly) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    
    ctx?.lineTo(x, y);
    ctx?.stroke();
    setHasSignature(true);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
      setHasSignature(false);
    }
  };

  const saveSignature = () => {
    const canvas = canvasRef.current;
    if (canvas && onSave) {
      onSave(canvas.toDataURL('image/png'));
    }
  };

  const downloadSignature = () => {
    const canvas = canvasRef.current;
    if (canvas && hasSignature) {
      const link = document.createElement('a');
      link.download = `signature-${signerName.toLowerCase().replace(/\s+/g, '-')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 bg-gradient-to-r from-slate-50 to-white border-b border-slate-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-md">
              <Pen size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Signature Pad</h3>
              <p className="text-sm text-slate-600 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                Signer: <span className="font-medium">{signerName}</span>
              </p>
            </div>
          </div>
          
          {hasSignature && !readonly && (
            <button
              onClick={downloadSignature}
              className="p-2 hover:bg-slate-200 rounded-lg transition"
              title="Download signature"
            >
              <Download size={18} className="text-slate-600" />
            </button>
          )}
        </div>
      </div>

      {/* Canvas Area */}
      <div className="p-6">
        <div className="relative">
          {/* Signature Guidelines */}
          <div className="absolute inset-x-0 bottom-0 text-center pb-2 pointer-events-none">
            <span className="text-xs text-slate-400 bg-white/80 px-3 py-1 rounded-full">
              {readonly ? 'Signed document' : 'Draw your signature above'}
            </span>
          </div>
          
          <div className={`
            relative border-2 rounded-xl overflow-hidden bg-white
            ${!readonly && !hasSignature ? 'border-dashed border-indigo-300' : 'border-slate-200'}
            transition-colors duration-200
          `}>
            {/* Grid Background */}
            <div className="absolute inset-0 bg-grid-slate-100 bg-grid-8" style={{ opacity: 0.4 }}></div>
            
            <canvas
              ref={canvasRef}
              width={600}
              height={200}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              className={`
                relative w-full bg-transparent cursor-crosshair
                ${readonly ? 'cursor-default' : 'cursor-crosshair'}
              `}
              style={{ touchAction: 'none' }}
            />
          </div>

          {/* Signature Info */}
          {hasSignature && (
            <div className="mt-3 flex items-center gap-2 text-xs">
              <Check size={14} className="text-emerald-600" />
              <span className="text-emerald-700">Signature captured</span>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      {!readonly && (
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center gap-3">
          <button
            onClick={clearSignature}
            disabled={!hasSignature}
            className={`
              flex-1 px-4 py-2.5 rounded-xl font-medium flex items-center justify-center gap-2
              transition-all duration-200
              ${hasSignature
                ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }
            `}
          >
            <RotateCcw size={18} />
            Clear
          </button>
          
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 bg-slate-200 text-slate-700 rounded-xl hover:bg-slate-300 transition font-medium flex items-center justify-center gap-2"
          >
            <X size={18} />
            Cancel
          </button>
          
          <button
            onClick={saveSignature}
            disabled={!hasSignature}
            className={`
              flex-1 px-4 py-2.5 rounded-xl font-medium flex items-center justify-center gap-2
              transition-all duration-200
              ${hasSignature
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 shadow-lg'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }
            `}
          >
            <Check size={18} />
            Sign Document
          </button>
        </div>
      )}

      {/* Read-only Footer */}
      {readonly && (
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
          <p className="text-xs text-slate-600 flex items-center gap-2">
            <Check size={14} className="text-emerald-600" />
            Signed on {new Date().toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            })}
          </p>
        </div>
      )}

      <style>{`
        .bg-grid-slate-100 {
          background-image: url("data:image/svg+xml,%3Csvg width='8' height='8' viewBox='0 0 8 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='8' height='8' fill='none'/%3E%3Cpath d='M0 0H8V8H0V0Z' fill='%23e2e8f0' fill-opacity='0.2'/%3E%3C/svg%3E");
        }
        .bg-grid-8 {
          background-size: 8px 8px;
        }
      `}</style>
    </div>
  );
};