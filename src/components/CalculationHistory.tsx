import { Clock, TrendingUp, DollarSign } from 'lucide-react';
import { Card } from './ui/Card';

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

interface CalculationHistoryProps {
  calculations: Calculation[];
}

export function CalculationHistory({ calculations }: CalculationHistoryProps) {
  if (calculations.length === 0) {
    return (
      <Card>
        <div className="text-center py-8">
          <Clock size={48} className="text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text-secondary mb-2">No Calculations Yet</h3>
          <p className="text-text-secondary">Your calculation history will appear here.</p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-3 mb-4">
        <Clock className="text-primary" size={24} />
        <h2 className="text-xl font-semibold">Calculation History</h2>
      </div>

      {calculations.map((calc, index) => (
        <Card key={index} className="hover:shadow-lg transition-shadow">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-semibold text-primary">{calc.tradingPair}</h3>
              <p className="text-sm text-text-secondary">
                {new Date(calc.timestamp).toLocaleDateString()} at{' '}
                {new Date(calc.timestamp).toLocaleTimeString()}
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-text-secondary">Position Size</div>
              <div className="font-semibold text-primary">
                ${calc.positionSizeUSD?.toLocaleString()}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-text-secondary">Entry</div>
              <div className="font-medium">${calc.entryPrice}</div>
            </div>
            <div>
              <div className="text-text-secondary">Stop Loss</div>
              <div className="font-medium">${calc.stopLossPrice}</div>
            </div>
            <div>
              <div className="text-text-secondary">Risk %</div>
              <div className="font-medium">{calc.riskPercentage}%</div>
            </div>
            <div>
              <div className="text-text-secondary">Risk Amount</div>
              <div className="font-medium text-red-500">${calc.riskAmount?.toLocaleString()}</div>
            </div>
          </div>

          {calc.riskRewardRatio && (
            <div className="mt-3 pt-3 border-t border-text-secondary/10">
              <div className="text-sm text-text-secondary">Risk/Reward Ratio</div>
              <div className="font-semibold text-green-500">1:{calc.riskRewardRatio.toFixed(2)}</div>
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}