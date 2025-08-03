import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/dashboard'); // Redirect to dashboard
  };

  // Inside Login component
return (
  <div
    className="min-h-screen flex flex-col items-center justify-center bg-black text-white font-arcade relative overflow-hidden"
  >
    {/* Robotic Background */}
    <div
      className="absolute inset-0 z-0 bg-cover bg-center opacity-10 animate-backgroundScroll"
      style={{ backgroundImage: "url('/robotic-bg.png')" }}
    ></div>

    {/* Blur layer */}
    <div className="absolute inset-0 backdrop-blur-sm bg-black/40 z-0"></div>

    {/* Login Content */}
    <div className="relative z-10 text-center">
      <h1 className="text-4xl mb-8">🤖 Intern Login</h1>
      <input
        type="text"
        placeholder="Username"
        className="p-2 mb-4 bg-gray-800 rounded"
      />
      <input
        type="password"
        placeholder="Password"
        className="p-2 mb-6 bg-gray-800 rounded"
      />
      <button
        onClick={handleLogin}
        className="px-6 py-2 bg-green-500 text-black rounded hover:bg-green-400"
      >
        Login
      </button>
    </div>
  </div>
);

};

export default Login;
