"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingDown, Wallet } from "lucide-react";

interface CostCalculatorProps {
  cityName: string;
  rentAverage: number; // e.g., 800 for Mexicali
}

export function CostCalculator({ cityName, rentAverage }: CostCalculatorProps) {
  const [usRent, setUsRent] = useState(2500);
  const [eatingOut, setEatingOut] = useState(400);
  
  // Simple multipliers for demo logic
  const savingsPerMonth = (usRent - rentAverage) + (eatingOut * 0.5); 
  const annualSavings = savingsPerMonth * 12;

  return (
    <div className="w-full max-w-3xl mx-auto glass-panel p-8 md:p-16 rounded-[40px] relative overflow-hidden shadow-2xl border border-[var(--glass-border)]">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 rounded-full bg-sand-500/20 text-sand-400">
          <Wallet className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-2xl font-serif font-bold text-[var(--text-primary)]">The Arbitrage Calculator</h3>
          <p className="text-[var(--text-secondary)] text-sm">See how much you save moving to {cityName}.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Inputs */}
        <div className="space-y-8">
          <div>
            <label className="flex justify-between text-sm font-medium text-[var(--text-secondary)] mb-4">
              <span>Your Current US Rent</span>
              <span className="text-[var(--text-primary)] font-bold">${usRent}</span>
            </label>
            <input 
              type="range" 
              min="1000" 
              max="5000" 
              step="100"
              value={usRent}
              onChange={(e) => setUsRent(parseInt(e.target.value))}
              className="w-full h-2 bg-current bg-opacity-10 rounded-lg appearance-none cursor-pointer accent-terracotta"
            />
            <div className="flex justify-between text-xs text-[var(--text-secondary)] opacity-50 mt-2">
              <span>$1k</span>
              <span>$5k+</span>
            </div>
          </div>

          <div>
            <label className="flex justify-between text-sm font-medium text-[var(--text-secondary)] mb-4">
              <span>Monthly Dining Out</span>
              <span className="text-[var(--text-primary)] font-bold">${eatingOut}</span>
            </label>
            <input 
              type="range" 
              min="100" 
              max="2000" 
              step="50"
              value={eatingOut}
              onChange={(e) => setEatingOut(parseInt(e.target.value))}
              className="w-full h-2 bg-current bg-opacity-10 rounded-lg appearance-none cursor-pointer accent-terracotta"
            />
          </div>
        </div>

        {/* Results */}
        <div className="flex flex-col justify-center items-center bg-current bg-opacity-5 rounded-2xl p-6 text-center relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-[var(--text-secondary)] mb-2">You could save</p>
            <motion.div 
              key={annualSavings}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-5xl font-bold text-turquoise mb-2"
            >
              ${annualSavings.toLocaleString()}
            </motion.div>
            <p className="text-[var(--text-secondary)] mb-6">per year</p>
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-turquoise bg-opacity-10 text-turquoise text-xs">
              <TrendingDown className="w-3 h-3" />
              <span>{Math.round((savingsPerMonth / (usRent + eatingOut)) * 100)}% Reduction in overhead</span>
            </div>
          </div>

          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-t from-turquoise/5 to-transparent" />
        </div>
      </div>
    </div>
  );
}
