import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { User, Phone, Lock, Hash, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Dropdown from '../components/Dropdown';
import Button from '../components/Button';
import { toast } from 'react-toastify';

const schema = yup.object().shape({
  name: yup
    .string()
    .required('Full Name is required')
    .min(3, 'Name must be at least 3 characters'),
  mobile: yup
    .string()
    .required('Mobile number is required')
    .matches(/^[0-9]{10}$/, 'Mobile number must be exactly 10 digits'),
  uid: yup
    .string()
    .required('Free Fire UID is required')
    .matches(/^[0-9]{8,12}$/, 'UID must be a number between 8 and 12 digits'),
  gender: yup
    .string()
    .required('Gender is required')
    .oneOf(['Male', 'Female', 'Other'], 'Please select a gender option'),
  password: yup
    .string()
    .required('Password is required')
    .min(4, 'Password must be at least 4 characters')
});

export const Register = () => {
  const { register: authRegister } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      mobile: '',
      uid: '',
      gender: 'Male',
      password: ''
    }
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await authRegister(data);
      setLoading(false);
      if (res.success) {
        toast.success('Registration successful! Welcome to the Arena. 🚀');
        navigate('/');
      } else {
        toast.error(res.message || 'Registration failed.');
      }
    } catch (err) {
      setLoading(false);
      toast.error('Something went wrong. Please try again.');
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold uppercase tracking-wider text-white text-center mb-1">
        Register Squad Roster
      </h2>
      <p className="text-xs text-gaming-gray text-center mb-6">
        Fill out player profile stats to initialize account
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        {/* Name */}
        <Input
          label="Full Name"
          type="text"
          placeholder="e.g. John Doe"
          icon={User}
          error={errors.name?.message}
          {...register('name')}
        />

        {/* Mobile */}
        <Input
          label="Mobile Number"
          type="tel"
          placeholder="e.g. 9876543210"
          icon={Phone}
          error={errors.mobile?.message}
          {...register('mobile')}
        />

        {/* UID */}
        <Input
          label="Free Fire UID"
          type="text"
          placeholder="e.g. 102938475"
          icon={Hash}
          error={errors.uid?.message}
          {...register('uid')}
        />

        {/* Gender Dropdown */}
        <Dropdown
          label="Gender"
          options={['Male', 'Female', 'Other']}
          error={errors.gender?.message}
          {...register('gender')}
        />

        {/* Password */}
        <Input
          label="Password"
          type="password"
          placeholder="Minimum 4 characters"
          icon={Lock}
          error={errors.password?.message}
          {...register('password')}
        />

        {/* Submit */}
        <Button
          type="submit"
          variant="primary"
          className="w-full py-3 mt-4"
          loading={loading}
        >
          Create Profile
        </Button>
      </form>

      {/* Login redirection */}
      <div className="text-center text-xs text-gaming-gray mt-6 border-t border-white/5 pt-4">
        Already have a squad?{' '}
        <Link to="/login" className="text-gaming-neonPurple hover:underline font-bold">
          Sign In
        </Link>
      </div>
    </div>
  );
};

export default Register;
