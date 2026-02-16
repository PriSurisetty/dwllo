import { useState, useMemo } from "react";
import { Property } from "../data/properties";
import { DollarSign, Calculator } from "lucide-react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Slider } from "./ui/slider";

interface MortgageCalculatorProps {
  property: Property;
}

export function MortgageCalculator({ property }: MortgageCalculatorProps) {
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

  const calculations = useMemo(() => {
    const downPayment = property.price * (downPaymentPercent / 100);
    const loanAmount = property.price - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    // Monthly mortgage payment (principal and interest)
    const monthlyPayment =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    // Monthly property tax
    const monthlyPropertyTax = property.propertyTax / 12;

    // Monthly HOA (if applicable)
    const monthlyHoa = property.hoaFees || 0;

    // Monthly insurance (estimate 0.5% of home value per year)
    const monthlyInsurance = (property.price * 0.005) / 12;

    // Total monthly payment
    const totalMonthly =
      monthlyPayment + monthlyPropertyTax + monthlyHoa + monthlyInsurance;

    return {
      downPayment,
      loanAmount,
      monthlyPayment,
      monthlyPropertyTax,
      monthlyHoa,
      monthlyInsurance,
      totalMonthly,
    };
  }, [property, downPaymentPercent, interestRate, loanTerm]);

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h2 className="text-xl mb-4 text-gray-900 flex items-center gap-2">
        <Calculator className="w-5 h-5" />
        Mortgage Calculator
      </h2>

      <div className="space-y-6">
        {/* Down Payment */}
        <div>
          <Label className="mb-3 block">
            Down Payment: {downPaymentPercent}% ($
            {calculations.downPayment.toLocaleString(undefined, {
              maximumFractionDigits: 0,
            })}
            )
          </Label>
          <Slider
            min={5}
            max={50}
            step={5}
            value={[downPaymentPercent]}
            onValueChange={(value) => setDownPaymentPercent(value[0])}
          />
        </div>

        {/* Interest Rate */}
        <div>
          <Label className="mb-2 block">Interest Rate (%)</Label>
          <Input
            type="number"
            step="0.1"
            min="0"
            max="15"
            value={interestRate}
            onChange={(e) => setInterestRate(parseFloat(e.target.value) || 0)}
          />
        </div>

        {/* Loan Term */}
        <div>
          <Label className="mb-2 block">Loan Term (years)</Label>
          <Input
            type="number"
            value={loanTerm}
            onChange={(e) => setLoanTerm(parseInt(e.target.value) || 30)}
          />
        </div>

        {/* Results */}
        <div className="pt-4 border-t border-gray-200 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Principal & Interest</span>
            <span className="text-gray-900">
              $
              {calculations.monthlyPayment.toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Property Tax</span>
            <span className="text-gray-900">
              $
              {calculations.monthlyPropertyTax.toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Home Insurance</span>
            <span className="text-gray-900">
              $
              {calculations.monthlyInsurance.toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })}
            </span>
          </div>
          {property.hoaFees && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">HOA Fees</span>
              <span className="text-gray-900">
                ${calculations.monthlyHoa.toLocaleString()}
              </span>
            </div>
          )}
          <div className="flex justify-between pt-3 border-t border-gray-200">
            <span className="text-gray-900">Total Monthly</span>
            <span className="text-blue-600 text-xl">
              $
              {calculations.totalMonthly.toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
