import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';
import Wave from './Wave';
import { useAuth } from '../context/AuthContext';

const Header: React.FC = () => {
    const { language, setLanguage } = useLanguage();
    const { user, logout } = useAuth();
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setLanguage(e.target.value as Language);
    };

    return (
        <header className="relative">
            <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
                <Wave color="fill-brand-red" />
            </div>
            <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 z-10">
                <div className="flex justify-between items-center py-6">
                    <Link to="/" className="flex items-center space-x-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" viewBox="0 0 20 20" fill="currentColor">
                           <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                        </svg>
                        <span className="text-xl font-bold text-white hidden sm:block">Devotional AP</span>
                    </Link>
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <select
                                value={language}
                                onChange={handleLanguageChange}
                                className="bg-black/30 text-white border-white/50 border rounded-md py-2 pl-3 pr-8 focus:ring-2 focus:ring-white appearance-none cursor-pointer"
                            >
                                <option value={Language.EN}>English</option>
                                <option value={Language.TE}>తెలుగు</option>
                                <option value={Language.HI}>हिंदी</option>
                                <option value={Language.TA}>தமிழ்</option>
                                <option value={Language.KA}>ಕನ್ನಡ</option>
                            </select>
                             <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
                                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
                            </div>
                        </div>
                        
                        {user ? (
                             <div className="relative">
                                <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="flex items-center space-x-2">
                                    <img src={user.picture} alt={user.name} className="h-9 w-9 rounded-full border-2 border-white" />
                                </button>
                                {isProfileOpen && (
                                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5">
                                        <div className="px-4 py-2 border-b">
                                            <p className="text-sm font-semibold text-gray-700">{user.name}</p>
                                            <p className="text-xs text-gray-500">{user.email}</p>
                                        </div>
                                        <button
                                            onClick={() => { logout(); setIsProfileOpen(false); }}
                                            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                             <Link to="/login" className="px-4 py-2 bg-white text-brand-red font-semibold rounded-md hover:bg-gray-200 transition-colors">
                                Login
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;