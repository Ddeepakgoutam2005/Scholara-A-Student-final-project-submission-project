import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ 
    name: '', email: '', password: '', role: 'student', department: '', roll_number: '', employee_id: '' 
  });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await register(formData);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Image Side */}
      <div className="hidden md:flex w-5/12 bg-green-600 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
             {/* Pattern or gradient */}
        </div>
        <div className="z-10 text-center text-white p-12">
            <h1 className="text-4xl font-bold mb-4">Join Scholara</h1>
            <p className="text-xl">"The beautiful thing about learning is that no one can take it away from you."</p>
            <p className="mt-4 italic">- B.B. King</p>
        </div>
      </div>

      {/* Form Side */}
      <div className="w-full md:w-7/12 flex justify-center items-center p-8">
        <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg">
            <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Create Account</h2>
            {error && <div className="bg-red-100 text-red-700 p-3 mb-6 rounded border border-red-200">{error}</div>}
            
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Full Name</label>
                    <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    />
                </div>
                
                <div className="md:col-span-2">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Email Address</label>
                    <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Password</label>
                    <input
                    type="password"
                    placeholder="Create a password"
                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    />
                </div>

                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">I am a...</label>
                    <select
                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    >
                    <option value="student">Student</option>
                    <option value="faculty">Faculty</option>
                    </select>
                </div>

                <div>
                    <label className="block text-gray-700 text-sm font-bold mb-2">Department</label>
                    <input
                    type="text"
                    placeholder="e.g. CS"
                    className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    />
                </div>
                
                {formData.role === 'student' && (
                <div className="md:col-span-2">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Roll Number</label>
                    <input
                        type="text"
                        placeholder="e.g. 123456"
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                        value={formData.roll_number}
                        onChange={(e) => setFormData({ ...formData, roll_number: e.target.value })}
                        required
                    />
                </div>
                )}

                {formData.role === 'faculty' && (
                <div className="md:col-span-2">
                    <label className="block text-gray-700 text-sm font-bold mb-2">Employee ID</label>
                    <input
                        type="text"
                        placeholder="e.g. EMP001"
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                        value={formData.employee_id}
                        onChange={(e) => setFormData({ ...formData, employee_id: e.target.value })}
                        required
                    />
                </div>
                )}

                <div className="md:col-span-2 mt-4">
                    <button type="submit" className="w-full bg-green-600 text-white p-3 rounded-lg font-bold hover:bg-green-700 transition duration-300 shadow-md">
                        Register Account
                    </button>
                </div>
            </form>
            <p className="mt-4 text-center text-gray-600">
                Already have an account? <a href="/login" className="text-green-600 font-bold hover:underline">Login</a>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
