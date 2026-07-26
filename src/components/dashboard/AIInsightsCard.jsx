import React, { useState } from 'react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Sparkles, ChevronRight, ArrowRight } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';

export const AIInsightsCard = () => {
  const { insights, addToast, setIsAddGoalOpen } = useFinance();
  const [activeIdx, setActiveIdx] = useState(0);

  const current = insights[activeIdx] || insights[0];

  const handleAction = (item) => {
    if (item.id === 'ins-1') {
      setIsAddGoalOpen(true);
    } else {
      addToast('Insight Action Triggered', `Executed action: ${item.actionText}`);
    }
  };

  return (
    <Card className="bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 border-slate-700 relative overflow-hidden flex flex-col justify-between text-slate-100">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-3xl bg-sky-500 text-white shadow-[0_20px_40px_-24px_rgba(56,189,248,0.75)]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-display">Smart AI Financial Advisory</h3>
              <p className="text-xs text-slate-400">Algorithmic spending & yield intelligence</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {insights.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`h-2 rounded-full transition-all ${activeIdx === idx ? 'w-6 bg-sky-400' : 'w-2 bg-slate-700'}`}
              />
            ))}
          </div>
        </div>

        {/* Active Insight Card */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Badge variant={current.type === 'positive' ? 'sky' : current.type === 'warning' ? 'peach' : 'butter'}>
              {current.badge}
            </Badge>
            <span className="text-xs font-mono font-semibold text-slate-200">{current.impact}</span>
          </div>

          <h4 className="text-lg font-semibold text-white">{current.title}</h4>
          <p className="text-sm text-slate-300 leading-relaxed">{current.description}</p>
        </div>
      </div>

      <div className="pt-5 mt-5 border-t border-slate-700 flex items-center justify-between">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => handleAction(current)}
          icon={ArrowRight}
          iconPosition="right"
          className="bg-sky-500 hover:bg-sky-400 text-white border border-sky-500"
        >
          {current.actionText}
        </Button>

        <button
          onClick={() => setActiveIdx((prev) => (prev + 1) % insights.length)}
          className="text-xs text-slate-300 hover:text-white font-medium flex items-center gap-1"
        >
          Next Insight <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </Card>
  );
};
