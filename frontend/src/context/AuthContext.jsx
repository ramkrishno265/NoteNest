import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token') || '');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (token) {
            // লোকাল স্টোরেজে টোকেন থাকলে ইউজারকে লগইন স্টেটেই রাখবো
            // (ভবিষ্যতে এখানে ব্যাকএন্ডে রিকোয়েস্ট পাঠিয়ে ইউজার ডাটা ফেচ করা যাবে)
            setUser({ loggedIn: true }); 
        } else {
            setUser(null);
        }
        setLoading(false);
    }, [token]);

    // লগইন ফাংশন
    const login = (jwtToken, userData) => {
        localStorage.setItem('token', jwtToken);
        setToken(jwtToken);
        setUser(userData);
    };

    // লগআউট ফাংশন
    const logout = () => {
        localStorage.removeItem('token');
        setToken('');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, logout }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};