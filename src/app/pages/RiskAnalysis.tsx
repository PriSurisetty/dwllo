import { useState } from "react";
import { properties } from "../data/properties";
import { mockUserProfile, calculateBuyerRisk } from "../data/userProfile";
import {
  AlertTriangle,
  TrendingUp,
  Shield,
  User,
  Home as HomeIcon,
  Droplet,
  Flame,
  Wind,
  Building,
} from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Label } from "../components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Progress } from "../components/ui/progress";

export function RiskAnalysis() {
  const [selectedPropertyId, setSelectedPropertyId] = useState(properties[0].id);
  const selectedProperty = properties.find((p) => p.id === selectedPropertyId) || properties[0];

  // Calculate buyer-specific risk for the selected property
  const buyerRisk = calculateBuyerRisk(mockUserProfile, selectedProperty.price);

  // Property risk factors (environmental, structural, etc.)
  const calculatePropertyRisk = (property: typeof selectedProperty) => {
    const age = 2026 - property.yearBuilt;
    let ageRisk = "Low";
    let ageScore = 85;
    
    if (age > 50) {
      ageRisk = "High";
      ageScore = 55;
    } else if (age > 30) {
      ageRisk = "Medium";
      ageScore = 70;
    }

    // Overall property risk score
    let propertyScore = 100;
    propertyScore -= property.crimeRate === "High" ? 30 : property.crimeRate === "Medium" ? 15 : 0;
    propertyScore -= property.floodRisk === "High" ? 25 : property.floodRisk === "Moderate" ? 12 : 0;
    propertyScore -= age > 50 ? 20 : age > 30 ? 10 : 0;
    propertyScore -= property.marketTrend === "Declining" ? 15 : 0;

    return {
      ageRisk,
      ageScore,
      age,
      overallScore: Math.round(propertyScore),
    };
  };

  const propertyRisk = calculatePropertyRisk(selectedProperty);

  // Radar chart data for buyer financial health
  const buyerRadarData = [
    {
      factor: "Credit",
      score: mockUserProfile.creditScore / 8.5, // Scale to 100
      fullMark: 100,
    },
    {
      factor: "Income",
      score: 85, // Based on stability
      fullMark: 100,
    },
    {
      factor: "Savings",
      score: buyerRisk.affordabilityScore,
      fullMark: 100,
    },
    {
      factor: "Debt Ratio",
      score: Math.max(0, 100 - (mockUserProfile.debtToIncomeRatio || 0) * 2),
      fullMark: 100,
    },
    {
      factor: "Down Payment",
      score: Math.min(100, (mockUserProfile.downPaymentSaved / selectedProperty.price) * 500),
      fullMark: 100,
    },
  ];

  // Property environmental risks
  const environmentalRisks = [
    {
      name: "Flood Risk",
      level: selectedProperty.floodRisk,
      score: selectedProperty.floodRisk === "Low" ? 90 : selectedProperty.floodRisk === "Moderate" ? 60 : 30,
      icon: Droplet,
    },
    {
      name: "Fire Risk",
      level: "Low",
      score: 85,
      icon: Flame,
    },
    {
      name: "Hurricane Risk",
      level: "Low",
      score: 95,
      icon: Wind,
    },
    {
      name: "Crime",
      level: selectedProperty.crimeRate,
      score: selectedProperty.crimeRate === "Low" ? 90 : selectedProperty.crimeRate === "Medium" ? 60 : 30,
      icon: Shield,
    },
  ];

  // Market comparison data
  const marketComparisonData = [
    { metric: "Price/SqFt", property: Math.round(selectedProperty.price / selectedProperty.sqft), market: 245 },
    { metric: "Days on Market", property: selectedProperty.daysOnMarket, market: 18 },
    { metric: "Property Tax Rate", property: selectedProperty.taxRate, market: 2.2 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl mb-2 text-gray-900">Risk Analysis</h1>
        <p className="text-gray-600">
          Comprehensive risk assessment for properties and your financial profile
        </p>
      </div>

      {/* Property Selector */}
      <div className="mb-8 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center gap-4">
          <Label>Select Property to Analyze:</Label>
          <Select value={selectedPropertyId} onValueChange={setSelectedPropertyId}>
            <SelectTrigger className="w-96">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {properties.map((property) => (
                <SelectItem key={property.id} value={property.id}>
                  {property.title} - ${property.price.toLocaleString()}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Risk Tabs */}
      <Tabs defaultValue="property" className="mb-8">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="property" className="flex items-center gap-2">
            <HomeIcon className="w-4 h-4" />
            Property Risk Analysis
          </TabsTrigger>
          <TabsTrigger value="buyer" className="flex items-center gap-2">
            <User className="w-4 h-4" />
            Buyer Risk Analysis
          </TabsTrigger>
        </TabsList>

        {/* Property Risk Tab */}
        <TabsContent value="property" className="space-y-8">
          {/* Property Risk Score */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl mb-2 text-gray-900">
                  Property Risk Score
                </h2>
                <p className="text-gray-600">
                  Overall assessment of this property's investment risk
                </p>
              </div>
              <div className="text-right">
                <div className="text-5xl mb-1" style={{ 
                  color: propertyRisk.overallScore >= 80 ? '#22c55e' : 
                         propertyRisk.overallScore >= 60 ? '#f59e0b' : '#ef4444' 
                }}>
                  {propertyRisk.overallScore}
                </div>
                <p className="text-gray-600">out of 100</p>
                <p className="text-sm mt-1">
                  {propertyRisk.overallScore >= 80 ? 'Low Risk' : 
                   propertyRisk.overallScore >= 60 ? 'Medium Risk' : 'High Risk'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Environmental Risks */}
              <div>
                <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Environmental Risks
                </h3>
                <div className="space-y-4">
                  {environmentalRisks.map((risk) => (
                    <div key={risk.name}>
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-2">
                          <risk.icon className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-700">{risk.name}</span>
                        </div>
                        <span className={`text-sm px-2 py-1 rounded ${
                          risk.level === "Low" ? "bg-green-100 text-green-700" :
                          risk.level === "Moderate" || risk.level === "Medium" ? "bg-yellow-100 text-yellow-700" :
                          "bg-red-100 text-red-700"
                        }`}>
                          {risk.level}
                        </span>
                      </div>
                      <Progress value={risk.score} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Structural & Age Factors */}
              <div>
                <h3 className="text-gray-900 mb-4 flex items-center gap-2">
                  <Building className="w-5 h-5" />
                  Property Condition
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-700">Property Age</span>
                      <span className="text-sm text-gray-900">{propertyRisk.age} years</span>
                    </div>
                    <Progress value={propertyRisk.ageScore} className="h-2" />
                    <p className="text-xs text-gray-500 mt-1">
                      {propertyRisk.age < 10 ? "New construction - minimal maintenance" :
                       propertyRisk.age < 30 ? "Modern home - moderate maintenance" :
                       "Older home - may need significant updates"}
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-700">Market Position</span>
                      <span className={`text-sm px-2 py-1 rounded ${
                        selectedProperty.marketTrend === "Rising" ? "bg-green-100 text-green-700" :
                        selectedProperty.marketTrend === "Stable" ? "bg-blue-100 text-blue-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        {selectedProperty.marketTrend}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      {selectedProperty.marketTrend === "Rising" ? "Values are appreciating in this area" :
                       selectedProperty.marketTrend === "Stable" ? "Market is steady" :
                       "Values may be declining"}
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-700">School District</span>
                      <span className="text-sm text-gray-900">{selectedProperty.schoolRating}/10</span>
                    </div>
                    <Progress value={selectedProperty.schoolRating * 10} className="h-2" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Market Comparison */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-xl mb-4 text-gray-900">Market Comparison</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={marketComparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="metric" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="property" fill="#3b82f6" name="This Property" />
                <Bar dataKey="market" fill="#94a3b8" name="Market Average" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Investment Considerations */}
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
            <h3 className="text-xl mb-3 text-gray-900">Investment Considerations</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>
                  Property is {propertyRisk.age} years old - expect {propertyRisk.age < 10 ? "minimal" : propertyRisk.age < 30 ? "moderate" : "significant"} maintenance costs
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>
                  {selectedProperty.floodRisk === "Low" ? "Low flood risk may result in lower insurance premiums" :
                   "Elevated flood risk may increase insurance costs"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>
                  {selectedProperty.marketTrend === "Rising" ? "Rising market suggests good appreciation potential" :
                   selectedProperty.marketTrend === "Stable" ? "Stable market provides predictable investment" :
                   "Declining market carries higher risk"}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>
                  School rating of {selectedProperty.schoolRating}/10 {selectedProperty.schoolRating >= 8 ? "is excellent and attracts families" : "may affect resale value"}
                </span>
              </li>
            </ul>
          </div>
        </TabsContent>

        {/* Buyer Risk Tab */}
        <TabsContent value="buyer" className="space-y-8">
          {/* Buyer Risk Score */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl mb-2 text-gray-900">
                  Your Financial Risk Score
                </h2>
                <p className="text-gray-600">
                  Assessment of your ability to afford this property
                </p>
              </div>
              <div className="text-right">
                <div className="text-5xl mb-1" style={{ 
                  color: buyerRisk.overallScore >= 80 ? '#22c55e' : 
                         buyerRisk.overallScore >= 60 ? '#f59e0b' : '#ef4444' 
                }}>
                  {buyerRisk.overallScore}
                </div>
                <p className="text-gray-600">out of 100</p>
                <p className="text-sm mt-1">
                  {buyerRisk.overallScore >= 80 ? 'Low Risk' : 
                   buyerRisk.overallScore >= 60 ? 'Medium Risk' : 'High Risk'}
                </p>
              </div>
            </div>

            {/* Financial Health Radar */}
            <div className="mb-6">
              <h3 className="text-gray-900 mb-4">Financial Health Profile</h3>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={buyerRadarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="factor" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar
                    name="Your Score"
                    dataKey="score"
                    stroke="#3b82f6"
                    fill="#3b82f6"
                    fillOpacity={0.6}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Detailed Risk Factors */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-gray-900 mb-4">Financial Stability</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-700">Credit Risk</span>
                      <span className={`text-sm px-2 py-1 rounded ${
                        buyerRisk.creditRisk === "Low" ? "bg-green-100 text-green-700" :
                        buyerRisk.creditRisk === "Medium" ? "bg-yellow-100 text-yellow-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        {buyerRisk.creditRisk}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      Credit score: {mockUserProfile.creditScore}
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-700">Income Stability</span>
                      <span className={`text-sm px-2 py-1 rounded ${
                        buyerRisk.incomeStability === "Stable" ? "bg-green-100 text-green-700" :
                        buyerRisk.incomeStability === "Moderate" ? "bg-yellow-100 text-yellow-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        {buyerRisk.incomeStability}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      {mockUserProfile.employmentYears} years employment
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-700">Debt Risk</span>
                      <span className={`text-sm px-2 py-1 rounded ${
                        buyerRisk.debtRisk === "Low" ? "bg-green-100 text-green-700" :
                        buyerRisk.debtRisk === "Medium" ? "bg-yellow-100 text-yellow-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        {buyerRisk.debtRisk}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      DTI: {mockUserProfile.debtToIncomeRatio?.toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-gray-900 mb-4">Affordability Analysis</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-700">Down Payment</span>
                      <span className={`text-sm px-2 py-1 rounded ${
                        buyerRisk.downPaymentAdequacy === "Sufficient" ? "bg-green-100 text-green-700" :
                        buyerRisk.downPaymentAdequacy === "Marginal" ? "bg-yellow-100 text-yellow-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        {buyerRisk.downPaymentAdequacy}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      ${mockUserProfile.downPaymentSaved.toLocaleString()} saved (
                      {((mockUserProfile.downPaymentSaved / selectedProperty.price) * 100).toFixed(1)}%)
                    </p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-700">Affordability Score</span>
                      <span className="text-sm text-gray-900">
                        {buyerRisk.affordabilityScore}/100
                      </span>
                    </div>
                    <Progress value={buyerRisk.affordabilityScore} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-700">Monthly Budget Impact</span>
                      <span className="text-sm text-gray-900">
                        ${Math.round(selectedProperty.price * 0.007).toLocaleString()}/mo
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      Estimated mortgage + taxes + insurance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Personalized Recommendations */}
          <div className={`rounded-xl p-6 border ${
            buyerRisk.overallScore >= 80 ? "bg-green-50 border-green-200" :
            buyerRisk.overallScore >= 60 ? "bg-yellow-50 border-yellow-200" :
            "bg-red-50 border-red-200"
          }`}>
            <h3 className="text-xl mb-3 text-gray-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Personalized Recommendations
            </h3>
            {buyerRisk.recommendations.length > 0 ? (
              <ul className="space-y-2 text-gray-700">
                {buyerRisk.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-700">
                No specific concerns identified. You're in a strong financial position for this purchase!
              </p>
            )}
          </div>

          {/* Financial Snapshot */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-xl mb-4 text-gray-900">Your Financial Snapshot</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Annual Income</p>
                <p className="text-xl text-gray-900">
                  ${mockUserProfile.annualIncome.toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Monthly Debts</p>
                <p className="text-xl text-gray-900">
                  ${mockUserProfile.monthlyDebts.toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Down Payment</p>
                <p className="text-xl text-gray-900">
                  ${mockUserProfile.downPaymentSaved.toLocaleString()}
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Credit Score</p>
                <p className="text-xl text-gray-900">
                  {mockUserProfile.creditScore}
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Note: Connect your bank account with Plaid for real-time financial data
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
