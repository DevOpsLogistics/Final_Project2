export interface PredictionInput {
  footfall: number;
  conversion: number;
  averageBill: number;
  marketing: number;
  staff: number;
}

export interface PredictionOutput {
  totalRevenue: number;
  totalCosts: number;
  netProfit: number;
  profitMargin: number;
  costs: {
    cogs: number;
    staff: number;
    fixed: number;
  };
}

export function calculatePrediction(input: PredictionInput): PredictionOutput {
  // Monthly calculations
  const days = 30;
  
  // 1. Revenue
  const customersPerDay = input.footfall * (input.conversion / 100);
  const dailyRevenue = customersPerDay * input.averageBill;
  const rawTotalRevenue = dailyRevenue * days;
  
  // Marketing Boost (assume 1M marketing increases footfall/conversion slightly)
  // For simplicity, we'll just apply a multiplier to revenue
  const marketingLift = 1 + (input.marketing / 100); 
  const totalRevenue = rawTotalRevenue * marketingLift;

  // 2. Costs
  // COGS (Cost of Goods Sold) - typically 30-35% in F&B
  const cogs = totalRevenue * 0.32;
  
  // Staff Cost (assume each staff member costs 7M/month)
  const staffCost = input.staff * 7000000;
  
  // Fixed Costs (Rent, Utilities, etc.)
  const fixedCosts = 35000000; // 35M base
  
  const totalCosts = cogs + staffCost + fixedCosts;
  
  // 3. Profit
  const netProfit = totalRevenue - totalCosts;
  const profitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

  return {
    totalRevenue: Math.round(totalRevenue),
    totalCosts: Math.round(totalCosts),
    netProfit: Math.round(netProfit),
    profitMargin: parseFloat(profitMargin.toFixed(1)),
    costs: {
      cogs: Math.round(cogs),
      staff: Math.round(staffCost),
      fixed: fixedCosts,
    }
  };
}
