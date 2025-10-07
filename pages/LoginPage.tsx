
import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Wave from '../components/Wave';
import { useAuth } from '../context/AuthContext';

const LoginPage: React.FC = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);
  
  const handleGoogleLogin = () => {
    // This is a simulation of a Google Login flow.
    // In a real app, you'd use a library like @react-oauth/google
    // to handle the OAuth2 flow and get a real user object.
    login();
  }

  return (
    <div className="bg-white min-h-screen flex flex-col justify-between">
       <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
            <Wave color="fill-brand-red" />
        </div>

      <div className="flex-grow flex items-center justify-center container mx-auto px-4 z-10">
        <div className="w-full max-w-sm bg-white p-8 rounded-2xl shadow-2xl border border-gray-100 text-center">
             <Link to="/" className="inline-block mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-brand-red" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
             </Link>
            <h1 className="text-3xl font-bold text-gray-800">Welcome</h1>
            <p className="text-gray-500 mt-2">Sign in to personalize your experience.</p>
            
            <div className="mt-8">
                <button 
                    onClick={handleGoogleLogin}
                    className="w-full inline-flex items-center justify-center py-3 px-4 text-gray-700 font-semibold rounded-lg bg-white border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-red transition-colors duration-300"
                >
                    <svg className="w-5 h-5 mr-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48px" height="48px"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.089,5.571l6.19,5.238C42.012,36.49,44,30.638,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path></svg>
                    Sign in with Google
                </button>
            </div>
             <p className="text-center text-sm text-gray-500 mt-8">
                Login to unlock personalized features.
            </p>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
        <Wave color="fill-brand-red" />
      </div>
    </div>
  );
};

export default LoginPage;