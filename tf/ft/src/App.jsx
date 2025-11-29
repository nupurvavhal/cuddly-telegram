import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SparklesCore } from './components/ui/sparkles';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ImmuneSystem from './components/ImmuneSystem';
import FreedomFund from './components/FreedomFund';
import SmartSplit from './components/SmartSplit';
import PhilosophyOnboarding from './components/PhilosophyOnboarding';
import SubscriptionManagement from './components/SubscriptionManagement';
import PhishingSniffer from './components/PhishingSniffer';
import BillNegotiation from './components/BillNegotiation';
import GoalMicroSaving from './components/GoalMicroSaving';
import WhatIfScenario from './components/WhatIfScenario';
import FinancialMirror from './components/FinancialMirror';
import TaxPrep from './components/TaxPrep';
import CreditScoreBooster from './components/CreditScoreBooster';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <div className="h-screen w-full bg-black flex flex-col items-center justify-center overflow-hidden rounded-md">

        {/* Main Title */}
        <h1 className="md:text-7xl text-3xl lg:text-9xl font-bold text-center text-white relative z-20">
          FinTwin
        </h1>

        {/* Subtitle */}
        <p className="text-neutral-400 mt-2 text-xl relative z-20">
          THE LAST FINANCIAL APP YOU'LL EVER NEED!!!
        </p>

        {/* Sparkles Effect Container */}
        <div className="w-[40rem] h-40 relative">

          {/* Gradients */}
          <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
          <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
          <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-1/4 blur-sm" />
          <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />

          {/* Sparkles Component */}
          <SparklesCore
            background="transparent"
            minSize={0.4}
            maxSize={1}
            particleDensity={1200}
            className="w-full h-full"
            particleColor="#FFFFFF"
          />

          {/* Black Mask */}
          <div className="absolute inset-0 w-full h-full bg-black [mask-image:radial-gradient(350px_200px_at_top,transparent_20%,white)]"></div>
        </div>
      </div>
    );
  }

  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route
              path="/"
              element={
                <div className="container mx-auto px-4 py-8">
                  <Dashboard />
                </div>
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/immune" element={<ImmuneSystem />} />
            <Route path="/freedom" element={<FreedomFund />} />
            <Route path="/split" element={<SmartSplit />} />
            <Route path="/philosophy" element={<PhilosophyOnboarding />} />
            <Route path="/subscriptions" element={<SubscriptionManagement />} />
            <Route path="/phishing" element={<PhishingSniffer />} />
            <Route path="/bills" element={<BillNegotiation />} />
            <Route path="/goals" element={<GoalMicroSaving />} />
            <Route path="/whatif" element={<WhatIfScenario />} />
            <Route path="/mirror" element={<FinancialMirror />} />
            <Route path="/tax" element={<TaxPrep />} />
            <Route path="/credit" element={<CreditScoreBooster />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
