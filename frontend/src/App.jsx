import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { LayoutDashboard, BrainCircuit, LogOut, Shield } from 'lucide-react';
import Dashboard from './components/Dashboard';
import ModelComparison from './components/ModelComparison';
import Login from './components/Login';

// Protected Route Wrapper
const RequireAuth = ({ children }) => {
  const isAuth = localStorage.getItem('isAuthenticated') === 'true';
  return isAuth ? children : <Navigate to="/login" replace />;
};

function SidebarLayout({ children }) {
  const location = useLocation();
  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen bg-background text-white font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-y-0 border-l-0 rounded-none flex flex-col h-screen sticky top-0">
        <div className="p-6 flex items-center gap-3 border-b border-white/5">
          <div className="w-8 h-8 bg-blue-500/20 flex items-center justify-center rounded-lg">
            <Shield className="w-5 h-5 text-blue-400" />
          </div>
          <span className="font-bold text-lg tracking-wide">NEXUS AI</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link 
            to="/" 
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${location.pathname === '/' ? 'bg-blue-500/10 text-blue-400 font-medium' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
          >
            <LayoutDashboard className="w-5 h-5" /> Live Ingestion
          </Link>
          <Link 
            to="/comparison" 
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${location.pathname === '/comparison' ? 'bg-purple-500/10 text-purple-400 font-medium' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
          >
            <BrainCircuit className="w-5 h-5" /> Model Analysis
          </Link>
        </nav>

        <div className="p-4 border-t border-white/5">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors">
            <LogOut className="w-5 h-5" /> Secure Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto h-screen">
        {children}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <RequireAuth>
            <SidebarLayout>
              <Dashboard />
            </SidebarLayout>
          </RequireAuth>
        } />
        <Route path="/comparison" element={
          <RequireAuth>
            <SidebarLayout>
              <ModelComparison />
            </SidebarLayout>
          </RequireAuth>
        } />
      </Routes>
    </BrowserRouter>
  );
}
