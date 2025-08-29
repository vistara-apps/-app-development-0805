interface PositionSizeParams {
  accountBalance: number;
  riskPercentage: number;
  entryPrice: number;
  stopLossPrice: number;
  takeProfitPrice?: number;
}

interface CalculationResult {
  positionSizeUSD: number;
  positionSizeUnits: number;
  riskAmount: number;
  riskRewardRatio?: number;
  percentageRisk: number;
  percentageReward?: number;
}

export function calculatePositionSize(params: PositionSizeParams): CalculationResult {
  const { accountBalance, riskPercentage, entryPrice, stopLossPrice, takeProfitPrice } = params;
  
  // Calculate risk per share/unit
  const riskPerUnit = Math.abs(entryPrice - stopLossPrice);
  
  // Calculate total risk amount
  const riskAmount = accountBalance * (riskPercentage / 100);
  
  // Calculate position size in units
  const positionSizeUnits = riskAmount / riskPerUnit;
  
  // Calculate position size in USD
  const positionSizeUSD = positionSizeUnits * entryPrice;
  
  // Calculate percentage risk
  const percentageRisk = (riskPerUnit / entryPrice) * 100;
  
  let riskRewardRatio: number | undefined;
  let percentageReward: number | undefined;
  
  if (takeProfitPrice) {
    const rewardPerUnit = Math.abs(takeProfitPrice - entryPrice);
    riskRewardRatio = rewardPerUnit / riskPerUnit;
    percentageReward = (rewardPerUnit / entryPrice) * 100;
  }
  
  return {
    positionSizeUSD,
    positionSizeUnits,
    riskAmount,
    riskRewardRatio,
    percentageRisk,
    percentageReward
  };
}