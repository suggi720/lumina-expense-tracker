import React from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Sparkles, Shield, HeartPulse, CheckCircle2 } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

export const FinancialHealthScore = () => {
  const { user } = useFinance();
  const score = user.healthScore || 92;

  // Calculate SVG dashoffset for circular gauge
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <Card className="flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-sage-50 text-sage-600 border border-sage-200">
              <HeartPulse className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-ink">Financial Health Index</h4>
              <p className="text-[11px] text-ink-muted">Real-time solvency & risk metric</p>
            </div>
          </div>
          <Badge variant="sage" size="sm">Strong</Badge>
        </div>

        {/* Circular Gauge Center */}
        <div className="flex items-center justify-center my-4 relative">
          <svg className="w-36 h-36 transform -rotate-90" viewBox="0 0 144 144">
            <circle
              cx="72"
              cy="72"
              r={radius}
              stroke="#F3F2EE"
              strokeWidth="10"
              fill="transparent"
            />
            <circle
              cx="72"
              cy="72"
              r={radius}
              stroke="#5A7A68"
              strokeWidth="10"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-3xl font-extrabold font-display text-ink tracking-tight">{score}</span>
            <span className="text-[10px] uppercase tracking-wider font-semibold text-ink-muted">out of 100</span>
          </div>
        </div>
      </div>

      {/* Sub Metrics breakdown */}
      <div className="space-y-2.5 pt-3 border-t border-paper-200 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-ink-muted">Savings Pacing</span>
          <span className="font-semibold text-sage-600">57.9% (Target &gt;30%)</span>
        </div>
        <div className="w-full bg-paper-200 rounded-full h-1.5 overflow-hidden">
          <div className="bg-sage-500 h-1.5 rounded-full" style={{ width: '57.9%' }} />
        </div>

        <div className="flex items-center justify-between pt-1">
          <span className="text-ink-muted">Emergency Reserve</span>
          <span className="font-semibold text-sage-600">81.6% Funded</span>
        </div>
        <div className="w-full bg-paper-200 rounded-full h-1.5 overflow-hidden">
          <div className="bg-sage-400 h-1.5 rounded-full" style={{ width: '81.6%' }} />
        </div>
      </div>
    </Card>
  );
};
