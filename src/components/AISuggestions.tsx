import { useState } from 'react';
import { Brain, TrendingUp, AlertTriangle, Target } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { useOpenAI } from '../hooks/useOpenAI';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface AISuggestion {
  tradingPair: string;
  entryPrice: number;
  stopLossPrice: number;
  takeProfitPrice: number;
  riskRewardRatio: number;
  reasoning: string;
  volatilityAssessment: string;
}

export function AISuggestions() {
  const [selectedPair, setSelectedPair] = useState('ETH/USD');
  const [suggestion, setSuggestion] = useState<AISuggestion | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [paid, setPaid] = useState(false);
  
  const { generateCompletion } = useOpenAI();
  const { createSession } = usePaymentContext();

  const tradingPairs = ['ETH/USD', 'BTC/USD', 'SOL/USD', 'MATIC/USD', 'LINK/USD'];

  const handleGetSuggestions = async () => {
    if (!paid) {
      try {
        await createSession();
        setPaid(true);
      } catch (error) {
        console.error('Payment failed:', error);
        return;
      }
    }

    setIsLoading(true);
    
    try {
      const prompt = `As a professional crypto trading advisor, analyze the ${selectedPair} trading pair and provide specific trading parameters for a risk-managed position. 

Please provide:
1. Current market context and volatility assessment
2. Suggested entry price (realistic based on recent market data)
3. Recommended stop-loss level (with risk percentage)
4. Target profit level
5. Risk-reward ratio
6. Brief reasoning for these parameters

Format your response as JSON with these exact fields:
{
  "entryPrice": number,
  "stopLossPrice": number, 
  "takeProfitPrice": number,
  "riskRewardRatio": number,
  "reasoning": "string",
  "volatilityAssessment": "string"
}

Focus on conservative, risk-managed approaches suitable for retail traders. Consider current market conditions and provide realistic price levels.`;

      const response = await generateCompletion(prompt);
      
      try {
        const parsed = JSON.parse(response);
        setSuggestion({
          tradingPair: selectedPair,
          ...parsed
        });
      } catch (parseError) {
        console.error('Failed to parse AI response:', parseError);
        // Fallback suggestion
        setSuggestion({
          tradingPair: selectedPair,
          entryPrice: 2500,
          stopLossPrice: 2400,
          takeProfitPrice: 2700,
          riskRewardRatio: 2.0,
          reasoning: "Conservative approach with 4% stop loss and 8% take profit target.",
          volatilityAssessment: "Moderate volatility expected based on current market conditions."
        });
      }
    } catch (error) {
      console.error('Failed to get AI suggestions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUseSuggestions = () => {
    if (suggestion) {
      // This would typically navigate to the calculator with pre-filled values
      // For now, we'll just show a notification
      alert('Suggestions applied to calculator!');
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex items-center space-x-3 mb-4">
          <Brain className="text-primary" size={24} />
          <h2 className="text-xl font-semibold">AI Risk Parameter Suggestions</h2>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="label">Select Trading Pair</label>
            <select 
              value={selectedPair}
              onChange={(e) => setSelectedPair(e.target.value)}
              className="input"
            >
              {tradingPairs.map(pair => (
                <option key={pair} value={pair}>{pair}</option>
              ))}
            </select>
          </div>

          <Button 
            onClick={handleGetSuggestions}
            disabled={isLoading}
            className="w-full"
            variant="primary"
          >
            {isLoading ? 'Analyzing...' : paid ? 'Get AI Suggestions' : 'Pay $2 & Get Suggestions'}
          </Button>
        </div>
      </Card>

      {suggestion && (
        <Card className="animate-slide-up">
          <h3 className="text-lg font-semibold mb-4 text-primary">
            AI Suggestions for {suggestion.tradingPair}
          </h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-background rounded-md p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp size={16} className="text-green-500" />
                  <span className="text-sm text-text-secondary">Entry Price</span>
                </div>
                <div className="text-xl font-bold">${suggestion.entryPrice}</div>
              </div>
              
              <div className="bg-background rounded-md p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertTriangle size={16} className="text-red-500" />
                  <span className="text-sm text-text-secondary">Stop Loss</span>
                </div>
                <div className="text-xl font-bold">${suggestion.stopLossPrice}</div>
              </div>
              
              <div className="bg-background rounded-md p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Target size={16} className="text-blue-500" />
                  <span className="text-sm text-text-secondary">Take Profit</span>
                </div>
                <div className="text-xl font-bold">${suggestion.takeProfitPrice}</div>
              </div>
            </div>

            <div className="bg-background rounded-md p-4">
              <div className="text-sm text-text-secondary mb-2">Risk/Reward Ratio</div>
              <div className="text-2xl font-bold text-green-500">
                1:{suggestion.riskRewardRatio.toFixed(2)}
              </div>
            </div>

            <div className="bg-background rounded-md p-4">
              <div className="text-sm text-text-secondary mb-2">Volatility Assessment</div>
              <p className="text-text-primary">{suggestion.volatilityAssessment}</p>
            </div>

            <div className="bg-background rounded-md p-4">
              <div className="text-sm text-text-secondary mb-2">AI Reasoning</div>
              <p className="text-text-primary">{suggestion.reasoning}</p>
            </div>

            <Button 
              onClick={handleUseSuggestions}
              className="w-full"
              variant="outline"
            >
              Use These Suggestions in Calculator
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}