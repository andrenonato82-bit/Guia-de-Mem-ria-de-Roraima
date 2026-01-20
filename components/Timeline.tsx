import React from 'react';
import { PeriodoHistorico } from '../types';

interface TimelineProps {
  selectedPeriod: PeriodoHistorico;
  onSelectPeriod: (period: PeriodoHistorico) => void;
}

const Timeline: React.FC<TimelineProps> = ({ selectedPeriod, onSelectPeriod }) => {
  const periods = Object.values(PeriodoHistorico);

  return (
    <div className="w-full bg-stone-100 border-b border-stone-200 sticky top-0 z-20 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 overflow-x-auto">
        <div className="flex space-x-4 min-w-max md:justify-center">
          {periods.map((period) => {
            const isSelected = selectedPeriod === period;
            const isDictatorship = period === PeriodoHistorico.DITADURA;
            
            let buttonClass = "px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 border-2 ";
            
            if (isSelected) {
              if (isDictatorship) {
                buttonClass += "bg-ditadura-700 text-white border-ditadura-900 shadow-lg scale-105";
              } else {
                buttonClass += "bg-amazon-800 text-white border-amazon-900 shadow-lg scale-105";
              }
            } else {
              if (isDictatorship) {
                buttonClass += "bg-white text-ditadura-700 border-ditadura-200 hover:bg-ditadura-50 hover:border-ditadura-500";
              } else {
                buttonClass += "bg-white text-amazon-800 border-amazon-200 hover:bg-amazon-50 hover:border-amazon-600";
              }
            }

            return (
              <button
                key={period}
                onClick={() => onSelectPeriod(period)}
                className={buttonClass}
              >
                {period}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Timeline;