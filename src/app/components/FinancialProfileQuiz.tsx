import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface QuizData {
  annualIncome: string;
  monthlyDebts: string;
  creditScore: string;
  downPaymentSaved: string;
  employmentStatus: string;
  employmentYears: string;
  hasStudentLoans: boolean;
  hasCreditCardDebt: boolean;
  hasAutoLoan: boolean;
  preferredLocation: string;
  homeType: string;
  mustHaves: string[];
}

interface FinancialProfileQuizProps {
  onComplete: (data: QuizData) => void;
}

export function FinancialProfileQuiz({ onComplete }: FinancialProfileQuizProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<QuizData>({
    annualIncome: "",
    monthlyDebts: "",
    creditScore: "",
    downPaymentSaved: "",
    employmentStatus: "",
    employmentYears: "",
    hasStudentLoans: false,
    hasCreditCardDebt: false,
    hasAutoLoan: false,
    preferredLocation: "",
    homeType: "",
    mustHaves: [],
  });

  const totalSteps = 4;

  const updateField = (field: keyof QuizData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const toggleMustHave = (item: string) => {
    const current = formData.mustHaves;
    if (current.includes(item)) {
      updateField("mustHaves", current.filter((i) => i !== item));
    } else {
      updateField("mustHaves", [...current, item]);
    }
  };

  const canProceed = () => {
    if (step === 1) {
      return formData.annualIncome && formData.monthlyDebts && formData.creditScore;
    }
    if (step === 2) {
      return formData.downPaymentSaved && formData.employmentStatus && formData.employmentYears;
    }
    if (step === 3) {
      return true; // Debt info is optional
    }
    if (step === 4) {
      return formData.preferredLocation && formData.homeType;
    }
    return false;
  };

  const [scores, setScores] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = async () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      setIsLoading(true);
      try {
        const response = await fetch("http://127.0.0.1:5000/score", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        const result = await response.json();
        setScores(result);
      } catch (error) {
        console.error("Error fetching score:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">
              Step {step} of {totalSteps}
            </span>
            <span className="text-sm text-gray-600">
              {Math.round((step / totalSteps) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Income & Credit */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl mb-2 text-gray-900">
                Let's start with your finances
              </h2>
              <p className="text-gray-600">
                This helps us understand what you can afford
              </p>
            </div>

            <div>
              <Label className="mb-2 block">Annual Income ($)</Label>
              <Input
                type="number"
                placeholder="95000"
                value={formData.annualIncome}
                onChange={(e) => updateField("annualIncome", e.target.value)}
              />
            </div>

            <div>
              <Label className="mb-2 block">Total Monthly Debts ($)</Label>
              <Input
                type="number"
                placeholder="850"
                value={formData.monthlyDebts}
                onChange={(e) => updateField("monthlyDebts", e.target.value)}
              />
              <p className="text-sm text-gray-500 mt-1">
                Include car payments, student loans, credit cards, etc.
              </p>
            </div>

            <div>
              <Label className="mb-2 block">Credit Score Range</Label>
              <Select
                value={formData.creditScore}
                onValueChange={(value) => updateField("creditScore", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="750+">750+ (Excellent)</SelectItem>
                  <SelectItem value="700-749">700-749 (Good)</SelectItem>
                  <SelectItem value="650-699">650-699 (Fair)</SelectItem>
                  <SelectItem value="600-649">600-649 (Poor)</SelectItem>
                  <SelectItem value="<600">Below 600</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {/* Step 2: Employment & Savings */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl mb-2 text-gray-900">
                Employment & Savings
              </h2>
              <p className="text-gray-600">
                Tell us about your job stability and down payment
              </p>
            </div>

            <div>
              <Label className="mb-2 block">Down Payment Saved ($)</Label>
              <Input
                type="number"
                placeholder="85000"
                value={formData.downPaymentSaved}
                onChange={(e) => updateField("downPaymentSaved", e.target.value)}
              />
              <p className="text-sm text-gray-500 mt-1">
                How much have you saved for a down payment?
              </p>
            </div>

            <div>
              <Label className="mb-2 block">Employment Status</Label>
              <Select
                value={formData.employmentStatus}
                onValueChange={(value) => updateField("employmentStatus", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Full-time">Full-time Employee</SelectItem>
                  <SelectItem value="Part-time">Part-time Employee</SelectItem>
                  <SelectItem value="Self-employed">Self-employed</SelectItem>
                  <SelectItem value="Contract">Contract Worker</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="mb-2 block">Years at Current Job</Label>
              <Input
                type="number"
                step="0.5"
                placeholder="4.5"
                value={formData.employmentYears}
                onChange={(e) => updateField("employmentYears", e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Step 3: Existing Debts */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl mb-2 text-gray-900">
                Existing Debt Overview
              </h2>
              <p className="text-gray-600">
                Help us understand your current debt obligations
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg">
                <Checkbox
                  id="student-loans"
                  checked={formData.hasStudentLoans}
                  onCheckedChange={(checked) =>
                    updateField("hasStudentLoans", checked)
                  }
                />
                <Label htmlFor="student-loans" className="cursor-pointer flex-1">
                  I have student loans
                </Label>
              </div>

              <div className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg">
                <Checkbox
                  id="credit-card"
                  checked={formData.hasCreditCardDebt}
                  onCheckedChange={(checked) =>
                    updateField("hasCreditCardDebt", checked)
                  }
                />
                <Label htmlFor="credit-card" className="cursor-pointer flex-1">
                  I carry credit card debt
                </Label>
              </div>

              <div className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg">
                <Checkbox
                  id="auto-loan"
                  checked={formData.hasAutoLoan}
                  onCheckedChange={(checked) =>
                    updateField("hasAutoLoan", checked)
                  }
                />
                <Label htmlFor="auto-loan" className="cursor-pointer flex-1">
                  I have an auto loan
                </Label>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Preferences */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl mb-2 text-gray-900">
                Your Home Preferences
              </h2>
              <p className="text-gray-600">
                What are you looking for in your next home?
              </p>
            </div>

            <div>
              <Label className="mb-2 block">Preferred Location</Label>
              <Select
                value={formData.preferredLocation}
                onValueChange={(value) => updateField("preferredLocation", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a city" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Austin">Austin, TX</SelectItem>
                  <SelectItem value="Dripping Springs">Dripping Springs, TX</SelectItem>
                  <SelectItem value="Lakeway">Lakeway, TX</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="mb-2 block">Property Type</Label>
              <Select
                value={formData.homeType}
                onValueChange={(value) => updateField("homeType", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Single Family">Single Family Home</SelectItem>
                  <SelectItem value="Condo">Condo</SelectItem>
                  <SelectItem value="Townhouse">Townhouse</SelectItem>
                  <SelectItem value="Any">Any Type</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="mb-3 block">Must-Have Features</Label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "3+ bedrooms",
                  "2+ bathrooms",
                  "Good schools",
                  "Low crime",
                  "Modern home",
                  "Large yard",
                  "Pool",
                  "Garage",
                ].map((feature) => (
                  <div
                    key={feature}
                    className={`p-3 border-2 rounded-lg cursor-pointer transition-colors ${
                      formData.mustHaves.includes(feature)
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => toggleMustHave(feature)}
                  >
                    <span className="text-sm text-gray-900">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
          {step > 1 && (
            <Button
              onClick={handleBack}
              variant="outline"
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          )}
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className="flex-1 flex items-center justify-center gap-2"
          >
            {step === totalSteps ? "See Recommendations" : "Continue"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
      {scores && (
        <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-xl">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Your Financial Profile Score</h3>
          <div className="space-y-3">
            {Object.entries(scores).map(([key, value]) => (
              <div key={key} className="flex justify-between items-center">
                <span className="text-gray-700 capitalize">{key.replace("_", " ")}</span>
                <span className={`font-bold text-lg ${
                  (value as number) >= 80 ? "text-green-600" :
                  (value as number) >= 60 ? "text-yellow-600" : "text-red-600"
                }`}>
                  {value as number}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {isLoading && (
        <div className="mt-8 text-center text-gray-500">Calculating your score...</div>
      )}
    </div>
  );
}
