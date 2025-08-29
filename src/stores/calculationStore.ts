import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Calculation {
  id?: string;
  timestamp: string;
  tradingPair: string;
  accountBalance: string;
  riskPercentage: string;
  entryPrice: string;
  stopLossPrice: string;
  takeProfitPrice?: string;
  positionSizeUSD?: number;
  positionSizeUnits?: number;
  riskAmount?: number;
  riskRewardRatio?: number;
}

interface CalculationStore {
  calculations: Calculation[];
  addCalculation: (calculation: Calculation) => void;
  clearHistory: () => void;
}

export const useCalculationStore = create<CalculationStore>()(
  persist(
    (set) => ({
      calculations: [],
      addCalculation: (calculation) =>
        set((state) => ({
          calculations: [
            {
              ...calculation,
              id: Date.now().toString(),
            },
            ...state.calculations,
          ].slice(0, 50), // Keep only last 50 calculations
        })),
      clearHistory: () => set({ calculations: [] }),
    }),
    {
      name: 'leverage-calc-history',
    }
  )
);