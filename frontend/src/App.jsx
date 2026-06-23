import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

// 🔒 প্রটেক্টেড রুট কম্পোনেন্ট (লগইন ছাড়া অন্য পেজে যাওয়া আটকাবে)
const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  // ইউজার লগইন না থাকলে তাকে লগইন পেজে পাঠিয়ে দেবে
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* ১. হোম পেজ (লগইন করা ছাড়া দেখা যাবে না) */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } 
        />

        {/* ২. লগইন ও রেজিস্ট্রেশন পেজ */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ৩. ভুল কোনো ইউআরএল দিলে হোমে রিডাইরেক্ট করবে */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;