import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import PaymentCard from '../../components/PaymentCard';
import FileUpload from '../../components/FileUpload';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { toast } from 'react-toastify';
import { ShieldCheck, Info } from 'lucide-react';

const schema = yup.object().shape({
  utr: yup
    .string()
    .required('UTR (Transaction ID) is required')
    .matches(/^[0-9]{12}$/, 'UTR must be exactly 12 digits number'),
  screenshot: yup
    .string()
    .required('Payment slip screenshot is required')
});

export const Payment = () => {
  const { tournamentId, squadId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { tournaments, squads, joinTournament, settings } = useData();
  const [loading, setLoading] = useState(false);

  const tournament = tournaments.find((t) => t.id === tournamentId);
  const squad = squads.find((s) => s.id === squadId);

  const { register, control, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      utr: '',
      screenshot: ''
    }
  });

  if (!tournament || !squad) {
    return (
      <div className="text-center py-20 text-xs">
        <h3 className="text-sm font-bold text-white uppercase">Checkout Session Invalid</h3>
        <p className="text-gaming-gray mt-1">Please select tournament and squad details correctly.</p>
      </div>
    );
  }

  const onSubmit = (data) => {
    setLoading(true);
    setTimeout(() => {
      joinTournament({
        userId: user.id,
        tournamentId: tournament.id,
        tournamentTitle: tournament.title,
        squadId: squad.id,
        squadName: squad.name,
        utr: data.utr,
        screenshot: data.screenshot,
      });
      setLoading(false);
      toast.success('Payment submitted! Waiting for Admin approval. 🕒');
      navigate('/registered-matches');
    }, 1000);
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-lg font-black uppercase text-white tracking-wide">
          Submit Payment Verification
        </h2>
        <p className="text-xs text-gaming-gray uppercase tracking-wider">
          Complete transfer and upload receipt details below to register
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Left Column: UPI & instructions */}
        <div className="space-y-4">
          <PaymentCard
            upiId={settings?.upiId || 'esportsarena@upi'}
            qrCode={settings?.qrCode}
            amount={tournament.entryFee}
          />
          
          <div className="bg-gaming-card border border-white/5 p-4 rounded-lg flex items-start gap-2.5 text-xs text-gaming-lightGray">
            <Info size={16} className="text-gaming-neonCyan shrink-0 mt-0.5 animate-pulse" />
            <div className="space-y-1">
              <span className="font-bold text-white block">Auto Approval Note</span>
              <p className="text-gaming-gray text-[10px] leading-relaxed">
                Payments are reviewed within 15-30 minutes. Once approved, match keys and passwords appear in the <strong>Registered Matches</strong> tab.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Submission Form */}
        <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
          <h3 className="text-xs uppercase font-bold text-white tracking-widest border-b border-white/5 pb-2">
            Match Registration Summary
          </h3>

          <div className="bg-gaming-black/60 rounded p-3.5 border border-white/5 text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-gaming-gray">League Title:</span>
              <span className="text-white font-bold">{tournament.title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gaming-gray">Squad Tag:</span>
              <span className="text-gaming-neonPurple font-bold uppercase">{squad.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gaming-gray">Entry Fee Paid:</span>
              <span className="text-gaming-neonCyan font-bold">₹{tournament.entryFee}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-2">
            {/* UTR Input */}
            <Input
              label="12-digit UTR / Ref Number"
              placeholder="e.g. 129384019283"
              error={errors.utr?.message}
              {...register('utr')}
            />

            {/* Screenshot file upload */}
            <Controller
              control={control}
              name="screenshot"
              render={({ field: { onChange, value } }) => (
                <FileUpload
                  label="Upload payment screenshot proof"
                  onChange={onChange}
                  value={value}
                  error={errors.screenshot?.message}
                />
              )}
            />

            {/* Submit */}
            <Button
              type="submit"
              variant="primary"
              className="w-full py-3"
              loading={loading}
            >
              Confirm Payment
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Payment;
