import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Phone, Lock, Eye, EyeOff, Sparkles, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Button from '../components/Button';
import { toast } from 'react-toastify';

const schema = yup.object().shape({
  mobile: yup
    .string()
    .required('Mobile number is required')
    .matches(/^[0-9]{10}$/, 'Mobile number must be exactly 10 digits'),
  password: yup
    .string()
    .required('Password is required')
    .min(4, 'Password must be at least 4 characters')
});

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      mobile: '',
      password: '',
      rememberMe: false
    }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await login(data.mobile, data.password);
      setLoading(false);
      if (res.success) {
        toast.success(`Welcome back, ${res.user.name}! 🎮`);
        if (res.user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        toast.error(res.message || 'Login failed.');
      }
    } catch (err) {
      setLoading(false);
      toast.error('Something went wrong. Please try again.');
    }
  };

  const handleQuickFill = (mobile, password) => {
    setValue('mobile', mobile);
    setValue('password', password);
    toast.info('Credentials filled! Click Login.', { autoClose: 1500 });
  };

  return (
    <div>
      <h2 className="text-xl font-bold uppercase tracking-wider text-white text-center mb-1">
        Login Lobby
      </h2>
      <p className="text-xs text-gaming-gray text-center mb-6">
        Sign in to enter the matchmaking arena
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Mobile Input */}
        <Input
          label="Mobile Number"
          type="tel"
          placeholder="Enter 10-digit number"
          icon={Phone}
          error={errors.mobile?.message}
          {...register('mobile')}
        />

        {/* Password Input */}
        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter password"
            icon={Lock}
            error={errors.password?.message}
            {...register('password')}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute top-[34px] right-3 text-gaming-gray hover:text-white transition-colors duration-200"
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        {/* Utilities */}
        <div className="flex items-center justify-between text-xs pt-1">
          <label className="flex items-center gap-2 cursor-pointer text-gaming-gray hover:text-white transition-colors">
            <input
              type="checkbox"
              className="rounded bg-gaming-black border-white/10 text-gaming-neonPurple focus:ring-0 cursor-pointer"
              {...register('rememberMe')}
            />
            <span>Remember Me</span>
          </label>
          <button
            type="button"
            onClick={() => toast.info('Password reset is disabled for demo. Use Admin account (9999999999 / admin) to reset values.', { autoClose: 3000 })}
            className="text-gaming-neonCyan hover:underline font-semibold"
          >
            Forgot Password?
          </button>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          className="w-full py-3 mt-4"
          loading={loading}
        >
          Sign In
        </Button>
      </form>

      {/* Roster quick controls */}
      <div className="mt-6 border-t border-white/5 pt-4">
        <span className="block text-[10px] font-bold uppercase tracking-widest text-gaming-gray mb-2.5 text-center">
          Developer Test Shortcuts
        </span>
        <div className="grid grid-cols-2 gap-2 text-[10px]">
          <button
            onClick={() => handleQuickFill('8888888888', 'password')}
            className="bg-white/5 hover:bg-gaming-neonPurple/10 border border-white/5 hover:border-gaming-neonPurple/20 text-gaming-gray hover:text-white p-2 rounded transition-all flex items-center justify-center gap-1 cursor-pointer"
          >
            <Sparkles size={12} className="text-gaming-neonPurple" />
            Player (Jane)
          </button>
          <button
            onClick={() => handleQuickFill('9999999999', 'admin')}
            className="bg-white/5 hover:bg-gaming-neonCyan/10 border border-white/5 hover:border-gaming-neonCyan/20 text-gaming-gray hover:text-white p-2 rounded transition-all flex items-center justify-center gap-1 cursor-pointer"
          >
            <Shield size={12} className="text-gaming-neonCyan" />
            Admin (Console)
          </button>
        </div>
      </div>

      {/* Footer redirection */}
      <div className="text-center text-xs text-gaming-gray mt-6 border-t border-white/5 pt-4">
        Don't have a squad account?{' '}
        <Link to="/register" className="text-gaming-neonPurple hover:underline font-bold">
          Register Squad
        </Link>
      </div>
    </div>
  );
};

export default Login;
