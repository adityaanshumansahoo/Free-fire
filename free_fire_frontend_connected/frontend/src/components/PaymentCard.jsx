import React, { useState } from 'react';
import { Copy, Check, QrCode, CreditCard } from 'lucide-react';
import Button from './Button';

export const PaymentCard = ({ upiId, qrCode, amount }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="border border-white/5 rounded-lg bg-gaming-card p-6 flex flex-col items-center text-center glass-card">
      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gaming-neonCyan mb-4">
        <CreditCard size={14} />
        <span>Scan & Pay via UPI</span>
      </div>

      {/* QR Code Container */}
      <div className="bg-white p-3 rounded-lg border border-white/10 mb-4 shadow-glass">
        {qrCode ? (
          <img
            src={qrCode}
            alt="Payment QR Code"
            className="h-44 w-44 object-contain"
          />
        ) : (
          <div className="h-44 w-44 flex items-center justify-center bg-zinc-200 rounded text-zinc-800">
            <QrCode size={48} />
          </div>
        )}
      </div>

      {/* Upi Details block */}
      <div className="w-full bg-gaming-black/60 border border-white/5 rounded-md p-3.5 flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gaming-gray uppercase tracking-wider font-semibold">Entry Fee</span>
          <span className="text-gaming-neonCyan font-bold text-sm">₹{amount}</span>
        </div>
        
        <div className="border-t border-white/5 my-1.5"></div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-gaming-gray uppercase tracking-wider font-semibold">UPI ID</span>
          <div className="flex items-center gap-2">
            <span className="font-mono text-white text-xs select-all bg-gaming-dark px-2 py-0.5 rounded border border-white/5">
              {upiId || 'payment@esports'}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="text-gaming-gray hover:text-white transition-colors duration-200"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            </button>
          </div>
        </div>
      </div>

      <div className="text-[10px] text-gaming-gray mt-4 text-left leading-relaxed list-decimal pl-4 flex flex-col gap-1">
        <span>1. Open your payment app (GPay, PhonePe, Paytm).</span>
        <span>2. Scan the QR code or pay directly to the UPI ID.</span>
        <span>3. Copy the 12-digit transaction ID (UTR / Ref No).</span>
        <span>4. Paste it in the payment submission form below.</span>
      </div>
    </div>
  );
};

export default PaymentCard;
