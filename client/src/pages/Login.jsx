import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(formData.email, formData.password);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Image Side */}
      <div className="hidden md:flex w-1/2 bg-blue-600 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
            {/* Pattern or gradient can go here */}
        </div>
        <div className="z-10 text-center text-white p-12">
            <h1 className="text-4xl font-bold mb-4">Welcome Back!</h1>
            <p className="text-xl">"Success is not final, failure is not fatal: it is the courage to continue that counts."</p>
            <p className="mt-4 italic">- Winston Churchill</p>
        </div>
      </div>

      {/* Form Side */}
      <div className="w-full md:w-1/2 flex justify-center items-center p-8">
        <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Login to Scholara</h2>
            {error && <div className="bg-red-100 text-red-700 p-3 mb-6 rounded border border-red-200">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Email Address</label>
                    <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
                    <input
                    type="password"
                    placeholder="Enter your password"
                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    />
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded-lg font-bold hover:bg-blue-700 transition duration-300 shadow-md">
                    Sign In
                </button>
            </form>
            <p className="mt-4 text-center text-gray-600">
                Don't have an account? <a href="/register" className="text-blue-600 font-bold hover:underline">Register</a>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
