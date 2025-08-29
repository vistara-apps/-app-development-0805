import { useState } from 'react';
import { DollarSign, TrendingUp, Shield, Calculator } from 'lucide-react';
import { Card } from './ui/Card';
import { NumberInput } from './ui/NumberInput';
import { Button } from './ui/Button';
import { useCalculationStore } from '../stores/calculationStore';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { calculatePositionSize } from '../utils/calculations';

export function PositionCalculator() {
  const [formData, setFormData] = useState({
    accountBalance: '',
    riskPercentage: '2',
    entryPrice: '',
    stopLossPrice: '',
    takeProfitPrice: '',
    tradingPair: 'ETH/USD'
  });
  
  const [result, setResult] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [paid, setPaid] = useState(false);
  
  const { addCalculation } = useCalculationStore();
  const { createSession } = usePaymentContext();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCalculate = async () => {
    if (!paid) {
      try {
        await createSession();
        setPaid(true);
      } catch (error) {
        console.error('Payment failed:', error);
        return;
      }
    }

    setIsCalculating(true);
    
    try {
      const calculationResult = calculatePositionSize({
        accountBalance: parseFloat(formData.accountBalance),
        riskPercentage: parseFloat(formData.riskPercentage),
        entryPrice: parseFloat(formData.entryPrice),
        stopLossPrice: parseFloat(formData.stopLossPrice),
        takeProfitPrice: formData.takeProfitPrice ? parseFloat(formData.takeProfitPrice) : undefined
      });

      setResult(calculationResult);
      
      // Save to history
      addCalculation({
        ...formData,
        ...calculationResult,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Calculation failed:', error);
    } finally {
      setIsCalculating(false);
    }
  };

  const isFormValid = formData.accountBalance && formData.riskPercentage && 
                     formData.entryPrice && formData.stopLossPrice;

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex items-center space-x-3 mb-4">
          <Calculator className="text-primary" size={24} />
          <h2 className="text-xl font-semibold">Position Size Calculator</h2>
        </div>
        
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <NumberInput
              label="Account Balance"
              value={formData.accountBalance}
              onChange={(value) => handleInputChange('accountBalance', value)}
              placeholder="10000"
              icon={DollarSign}
              currency="USD"
            />
            
            <NumberInput
              label="Risk Percentage"
              value={formData.riskPercentage}
              onChange={(value) => handleInputChange('riskPercentage', value)}
              placeholder="2"
              suffix="%"
              icon={Shield}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <NumberInput
              label="Entry Price"
              value={formData.entryPrice}
              onChange={(value) => handleInputChange('entryPrice', value)}
              placeholder="2500"
              icon={TrendingUp}
              currency="USD"
            />
            
            <NumberInput
              label="Stop Loss Price"
              value={formData.stopLossPrice}
              onChange={(value) => handleInputChange('stopLossPrice', value)}
              placeholder="2400"
              icon={TrendingUp}
              currency="USD"
            />
          </div>

          <NumberInput
            label="Take Profit Price (Optional)"
            value={formData.takeProfitPrice}
            onChange={(value) => handleInputChange('takeProfitPrice', value)}
            placeholder="2700"
            icon={TrendingUp}
            currency="USD"
          />

          <Button 
            onClick={handleCalculate}
            disabled={!isFormValid || isCalculating}
            className="w-full"
            variant="primary"
          >
            {isCalculating ? 'Calculating...' : paid ? 'Calculate Position' : 'Pay $2 & Calculate'}
          </Button>
        </div>
      </Card>

      {result && (
        <Card className="animate-slide-up">
          <h3 className="text-lg font-semibold mb-4 text-primary">Calculation Results</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-background rounded-md p-4">
              <div className="text-sm text-text-secondary mb-1">Position Size (USD)</div>
              <div className="text-2xl font-bold text-primary">
                ${result.positionSizeUSD?.toLocaleString()}
              </div>
            </div>
            
            <div className="bg-background rounded-md p-4">
              <div className="text-sm text-text-secondary mb-1">Position Size (Units)</div>
              <div className="text-2xl font-bold text-primary">
                {result.positionSizeUnits?.toFixed(4)} {formData.tradingPair.split('/')[0]}
              </div>
            </div>
            
            <div className="bg-background rounded-md p-4">
              <div className="text-sm text-text-secondary mb-1">Risk Amount</div>
              <div className="text-xl font-semibold text-red-500">
                ${result.riskAmount?.toLocaleString()}
              </div>
            </div>
            
            {result.riskRewardRatio && (
              <div className="bg-background rounded-md p-4">
                <div className="text-sm text-text-secondary mb-1">Risk/Reward Ratio</div>
                <div className="text-xl font-semibold text-green-500">
                  1:{result.riskRewardRatio.toFixed(2)}
                </div>
              </div>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}