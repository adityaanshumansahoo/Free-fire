import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Shield, ArrowLeft, Gamepad, Award, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Input from '../../components/Input';
import Dropdown from '../../components/Dropdown';
import FileUpload from '../../components/FileUpload';
import Button from '../../components/Button';
import { toast } from 'react-toastify';

const playerSchema = yup.object().shape({
  name: yup.string().required('Player Name is required'),
  uid: yup.string().required('UID is required').matches(/^[0-9]{8,12}$/, 'UID must be 8-12 digits'),
  mobile: yup.string().required('Mobile is required').matches(/^[0-9]{10}$/, 'Mobile must be 10 digits'),
  gender: yup.string().required('Gender is required'),
  screenshot: yup.string()
});

const schema = yup.object().shape({
  name: yup.string().required('Squad Name is required').min(3, 'Squad name must be at least 3 characters'),
  players: yup.array().of(playerSchema).min(4, 'Exactly 4 players are required').max(4)
});

export const CreateSquad = () => {
  const { user } = useAuth();
  const { createSquad } = useData();
  const navigate = useNavigate();

  const [selectedMode, setSelectedMode] = useState(null); // 'Battle Royale' or 'Clash Squad'

  const { register, control, handleSubmit, setValue, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      players: [
        { name: '', uid: '', mobile: '', gender: 'Male', screenshot: '' },
        { name: '', uid: '', mobile: '', gender: 'Male', screenshot: '' },
        { name: '', uid: '', mobile: '', gender: 'Male', screenshot: '' },
        { name: '', uid: '', mobile: '', gender: 'Male', screenshot: '' }
      ]
    }
  });

  // Auto-fill logged-in user as Player 1 when mode is selected
  useEffect(() => {
    if (selectedMode && user) {
      setValue('players.0.name', user.name);
      setValue('players.0.uid', user.uid);
      setValue('players.0.mobile', user.mobile);
      setValue('players.0.gender', user.gender || 'Male');
    }
  }, [selectedMode, user, setValue]);

  const onSubmit = (data) => {
    if (!selectedMode) return;
    
    // Attach mode
    const squadPayload = {
      name: data.name,
      gameMode: selectedMode,
      players: data.players
    };

    createSquad(squadPayload, user.id);
    toast.success(`Squad "${data.name}" created successfully! 🛡️`);
    navigate('/my-squads');
  };

  const handleClearPlayer1 = () => {
    setValue('players.0.name', '');
    setValue('players.0.uid', '');
    setValue('players.0.mobile', '');
    setValue('players.0.gender', 'Male');
    setValue('players.0.screenshot', '');
    toast.info('Player 1 cleared.');
  };

  if (!selectedMode) {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-black uppercase text-white tracking-wide">
            Choose Game Mode
          </h2>
          <p className="text-xs text-gaming-gray uppercase tracking-wider">
            Select a matchmaking mode for your squad setup
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {/* Battle Royale Card */}
          <div 
            onClick={() => setSelectedMode('Battle Royale')}
            className="group border border-white/5 bg-gaming-card hover:border-gaming-neonPurple/50 rounded-lg p-8 cursor-pointer transition-all duration-300 flex flex-col items-center justify-between text-center glass-card hover:shadow-neon-purple/5"
          >
            <div className="h-16 w-16 rounded-full bg-gaming-black border border-white/5 flex items-center justify-center text-gaming-neonPurple shadow-inner group-hover:scale-115 transition-transform duration-300">
              <Gamepad size={32} />
            </div>
            <div className="my-6">
              <h3 className="text-lg font-black uppercase tracking-wider text-white">
                Battle Royale
              </h3>
              <p className="text-xs text-gaming-gray mt-2 leading-relaxed max-w-xs">
                Standard full map survival league. 48 teams drop on Bermuda/Purgatory. Tactics, survival, and team wipes.
              </p>
            </div>
            <Button variant="primary" size="sm" className="w-full">
              Select BR Mode
            </Button>
          </div>

          {/* Clash Squad Card */}
          <div 
            onClick={() => setSelectedMode('Clash Squad')}
            className="group border border-white/5 bg-gaming-card hover:border-gaming-neonCyan/50 rounded-lg p-8 cursor-pointer transition-all duration-300 flex flex-col items-center justify-between text-center glass-card hover:shadow-neon-cyan/5"
          >
            <div className="h-16 w-16 rounded-full bg-gaming-black border border-white/5 flex items-center justify-center text-gaming-neonCyan shadow-inner group-hover:scale-115 transition-transform duration-300">
              <Award size={32} />
            </div>
            <div className="my-6">
              <h3 className="text-lg font-black uppercase tracking-wider text-white">
                Clash Squad
              </h3>
              <p className="text-xs text-gaming-gray mt-2 leading-relaxed max-w-xs">
                Fast-paced 4v4 bracket knockouts. Limited round combat with strategic economy buy systems on Kalahari maps.
              </p>
            </div>
            <Button variant="cyan" size="sm" className="w-full">
              Select CS Mode
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSelectedMode(null)}
          className="p-2 bg-gaming-card border border-white/5 hover:border-gaming-neonPurple/50 rounded text-gaming-gray hover:text-white transition-all"
        >
          <ArrowLeft size={16} />
        </button>
        <div>
          <h2 className="text-lg font-black uppercase text-white tracking-wide">
            Configure {selectedMode} Squad
          </h2>
          <span className="text-[10px] uppercase font-bold text-gaming-gray">
            Enter squad name and 4 players details
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Squad Name */}
        <div className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card">
          <Input
            label="Squad Name / Team Tag"
            placeholder="e.g. TEAM ELITE FORCE"
            error={errors.name?.message}
            {...register('name')}
          />
        </div>

        {/* Players details */}
        <div className="space-y-6">
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="bg-gaming-card border border-white/5 rounded-lg p-6 glass-card space-y-4">
              <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
                <span className="text-xs font-black uppercase tracking-wider text-gaming-neonPurple flex items-center gap-1.5">
                  <Shield size={14} />
                  Player {index + 1} {index === 0 && '(Leader)'}
                </span>
                
                {index === 0 && (
                  <button
                    type="button"
                    onClick={handleClearPlayer1}
                    className="text-[10px] font-bold text-red-400 hover:underline flex items-center gap-1"
                  >
                    <Trash2 size={12} />
                    Clear Auto-fill
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <Input
                  label={`Player ${index + 1} Name`}
                  placeholder="In-game Name"
                  error={errors.players?.[index]?.name?.message}
                  {...register(`players.${index}.name`)}
                />

                {/* UID */}
                <Input
                  label="Free Fire UID"
                  placeholder="8-12 digit ID"
                  error={errors.players?.[index]?.uid?.message}
                  {...register(`players.${index}.uid`)}
                />

                {/* Mobile */}
                <Input
                  label="Mobile Number"
                  placeholder="10-digit phone"
                  error={errors.players?.[index]?.mobile?.message}
                  {...register(`players.${index}.mobile`)}
                />

                {/* Gender */}
                <Dropdown
                  label="Gender"
                  options={['Male', 'Female', 'Other']}
                  error={errors.players?.[index]?.gender?.message}
                  {...register(`players.${index}.gender`)}
                />

                {/* Screenshot Upload */}
                <div className="col-span-1 md:col-span-2">
                  <Controller
                    control={control}
                    name={`players.${index}.screenshot`}
                    render={({ field: { onChange, value } }) => (
                      <FileUpload
                        label="Game Profile Screenshot (Verification)"
                        onChange={onChange}
                        value={value}
                        error={errors.players?.[index]?.screenshot?.message}
                      />
                    )}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              reset();
              setSelectedMode(null);
            }}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => reset()}
          >
            Reset Form
          </Button>
          <Button
            type="submit"
            variant="primary"
          >
            Save Squad
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateSquad;
