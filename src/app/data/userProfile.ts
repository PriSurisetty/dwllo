export interface FinancialProfile {
  id: string;
  annualIncome: number;
  monthlyDebts: number;
  creditScore: number;
  downPaymentSaved: number;
  employmentStatus: string;
  employmentYears: number;
  hasStudentLoans: boolean;
  hasCreditCardDebt: boolean;
  hasAutoLoan: boolean;
  preferredLocation: string;
  homeType: string;
  mustHaves: string[];
  maxBudget?: number;
  debtToIncomeRatio?: number;
  recommendedBudget?: number;
}

export interface BuyerRiskAssessment {
  overallScore: number; // 0-100
  creditRisk: "Low" | "Medium" | "High";
  incomeStability: "Stable" | "Moderate" | "Unstable";
  debtRisk: "Low" | "Medium" | "High";
  downPaymentAdequacy: "Sufficient" | "Marginal" | "Insufficient";
  affordabilityScore: number; // 0-100
  recommendations: string[];
}

// Mock user financial profile (would come from quiz + Plaid in real implementation)
export const mockUserProfile: FinancialProfile = {
  id: "user-1",
  annualIncome: 95000,
  monthlyDebts: 850,
  creditScore: 740,
  downPaymentSaved: 85000,
  employmentStatus: "Full-time",
  employmentYears: 4.5,
  hasStudentLoans: true,
  hasCreditCardDebt: false,
  hasAutoLoan: true,
  preferredLocation: "Austin",
  homeType: "Single Family",
  mustHaves: ["3+ bedrooms", "Good schools", "Low crime"],
  debtToIncomeRatio: 28, // (850*12) / 95000 * 100
  recommendedBudget: 425000,
  maxBudget: 550000,
};

export function calculateBuyerRisk(
  profile: FinancialProfile,
  propertyPrice: number
): BuyerRiskAssessment {
  const monthlyIncome = profile.annualIncome / 12;
  const dtiRatio = (profile.monthlyDebts / monthlyIncome) * 100;
  const downPaymentPercent = (profile.downPaymentSaved / propertyPrice) * 100;
  
  // Estimated monthly payment (rough calculation)
  const loanAmount = propertyPrice - profile.downPaymentSaved;
  const monthlyPayment = (loanAmount * 0.007) + (propertyPrice * 0.021 / 12); // 7% of loan + property tax
  const totalDti = ((profile.monthlyDebts + monthlyPayment) / monthlyIncome) * 100;

  // Calculate risks
  let creditRisk: "Low" | "Medium" | "High" = "Low";
  if (profile.creditScore < 650) creditRisk = "High";
  else if (profile.creditScore < 700) creditRisk = "Medium";

  let debtRisk: "Low" | "Medium" | "High" = "Low";
  if (totalDti > 43) debtRisk = "High";
  else if (totalDti > 36) debtRisk = "Medium";

  let downPaymentAdequacy: "Sufficient" | "Marginal" | "Insufficient" = "Sufficient";
  if (downPaymentPercent < 10) downPaymentAdequacy = "Insufficient";
  else if (downPaymentPercent < 20) downPaymentAdequacy = "Marginal";

  let incomeStability: "Stable" | "Moderate" | "Unstable" = "Stable";
  if (profile.employmentYears < 2) incomeStability = "Unstable";
  else if (profile.employmentYears < 3) incomeStability = "Moderate";

  // Overall score calculation (0-100)
  let score = 100;
  score -= profile.creditScore < 650 ? 30 : profile.creditScore < 700 ? 15 : 0;
  score -= totalDti > 43 ? 25 : totalDti > 36 ? 15 : 0;
  score -= downPaymentPercent < 10 ? 20 : downPaymentPercent < 20 ? 10 : 0;
  score -= profile.employmentYears < 2 ? 15 : profile.employmentYears < 3 ? 8 : 0;

  // Affordability score
  const affordabilityScore = Math.max(
    0,
    Math.min(100, 100 - (totalDti - 28) * 3)
  );

  // Generate recommendations
  const recommendations: string[] = [];
  if (creditRisk === "High") {
    recommendations.push("Consider improving your credit score before purchasing");
  }
  if (debtRisk === "High") {
    recommendations.push("Your debt-to-income ratio is high. Pay down existing debts first");
  }
  if (downPaymentAdequacy === "Insufficient") {
    recommendations.push("Save more for a down payment to avoid PMI and get better rates");
  }
  if (totalDti > 43) {
    recommendations.push("This property may strain your budget. Consider a lower price range");
  }
  if (score > 80) {
    recommendations.push("You're in excellent financial position for this purchase!");
  }

  return {
    overallScore: Math.round(score),
    creditRisk,
    incomeStability,
    debtRisk,
    downPaymentAdequacy,
    affordabilityScore: Math.round(affordabilityScore),
    recommendations,
  };
}
