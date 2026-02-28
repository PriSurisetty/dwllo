import { useState } from "react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ArrowRight, ArrowLeft, Info } from "lucide-react";

interface QuizData {
  primaryReason: string;
  budgetComfort: string;
  monthlyBudget: string;
  riskTolerance: string;
  priority: string;
  ownershipTimeline: string;
  locationFlexibility: string;
  schoolImportance: string;
  conditionPreference: string;
  lifestyleVsInvestment: string;
  rentalIntent: string;
}

interface FinancialProfileQuizProps {
  onComplete: (data: QuizData) => void;
}

export function FinancialProfileQuiz({ onComplete }: FinancialProfileQuizProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<QuizData>({
    primaryReason: "",
    budgetComfort: "",
    monthlyBudget: "",
    riskTolerance: "",
    priority: "",
    ownershipTimeline: "",
    locationFlexibility: "",
    schoolImportance: "",
    conditionPreference: "",
    lifestyleVsInvestment: "",
    rentalIntent: "",
  });

  // Organizing 11 questions into 3 logical steps
  const totalSteps = 3;

  const updateField = (field: keyof QuizData, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const canProceed = () => {
    if (step === 1) {
      return formData.primaryReason && formData.budgetComfort && formData.monthlyBudget && formData.riskTolerance;
    }
    if (step === 2) {
      return formData.priority && formData.ownershipTimeline && formData.locationFlexibility && formData.schoolImportance;
    }
    if (step === 3) {
      return formData.conditionPreference && formData.lifestyleVsInvestment && formData.rentalIntent;
    }
    return false;
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onComplete(formData);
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
            <span className="text-sm font-medium text-blue-600 uppercase tracking-wider">
              Tier 1 Assessment
            </span>
            <span className="text-sm text-gray-500">
              Step {step} of {totalSteps}
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Core Financials */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Baseline Financials</h2>
              <p className="text-gray-600">Let's define your budget boundaries.</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="mb-2 block">What is your primary reason for buying?</Label>
                <Select value={formData.primaryReason} onValueChange={(v) => updateField("primaryReason", v)}>
                  <SelectTrigger><SelectValue placeholder="Select one..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Personal residence">Personal residence</SelectItem>
                    <SelectItem value="Investment property">Investment property</SelectItem>
                    <SelectItem value="Vacation home">Vacation home</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="mb-2 block">How would you describe your budget situation?</Label>
                <Select value={formData.budgetComfort} onValueChange={(v) => updateField("budgetComfort", v)}>
                  <SelectTrigger><SelectValue placeholder="Select comfort level..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Very tight">Very tight - Stay well under max</SelectItem>
                    <SelectItem value="Somewhat tight">Somewhat tight - Little flexibility</SelectItem>
                    <SelectItem value="Comfortable">Comfortable - Some wiggle room</SelectItem>
                    <SelectItem value="Flexible">Flexible - Can stretch for the right home</SelectItem>
                    <SelectItem value="Very flexible">Very flexible - Budget is secondary</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="mb-2 block">What is your monthly budget range?</Label>
                <Select value={formData.monthlyBudget} onValueChange={(v) => updateField("monthlyBudget", v)}>
                  <SelectTrigger><SelectValue placeholder="Select range..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="<1500">Less than $1,500</SelectItem>
                    <SelectItem value="1500-2500">$1,500 – $2,500</SelectItem>
                    <SelectItem value="2500-3500">$2,500 – $3,500</SelectItem>
                    <SelectItem value="3500+">$3,500+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="mb-2 block">How comfortable are you with financial risk?</Label>
                <Select value={formData.riskTolerance} onValueChange={(v) => updateField("riskTolerance", v)}>
                  <SelectTrigger><SelectValue placeholder="Select tolerance..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Conservative">Conservative</SelectItem>
                    <SelectItem value="Moderate">Moderate</SelectItem>
                    <SelectItem value="Aggressive">Aggressive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Priorities & Timeline */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Priorities & Timeline</h2>
              <p className="text-gray-600">How long do you plan to hold and what matters most?</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="mb-2 block">If you could only have ONE, which would you prioritize?</Label>
                <Select value={formData.priority} onValueChange={(v) => updateField("priority", v)}>
                  <SelectTrigger><SelectValue placeholder="Select priority..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Strong rental income">Strong rental income</SelectItem>
                    <SelectItem value="High long-term price growth">High long-term price growth</SelectItem>
                    <SelectItem value="Best lifestyle fit">Best lifestyle fit (Schools/Neighborhood)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="mb-2 block">How long do you realistically plan to own this property?</Label>
                <Select value={formData.ownershipTimeline} onValueChange={(v) => updateField("ownershipTimeline", v)}>
                  <SelectTrigger><SelectValue placeholder="Select years..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="<3 years">Less than 3 years</SelectItem>
                    <SelectItem value="3-5">3–5 years</SelectItem>
                    <SelectItem value="5-10">5–10 years</SelectItem>
                    <SelectItem value="10+">10+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="mb-2 block">How open are you to different locations?</Label>
                <Select value={formData.locationFlexibility} onValueChange={(v) => updateField("locationFlexibility", v)}>
                  <SelectTrigger><SelectValue placeholder="Select flexibility..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Focused">Focused on one specific area</SelectItem>
                    <SelectItem value="Open">Open to options across metro area</SelectItem>
                    <SelectItem value="Flexible">I'm flexible on location</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="mb-2 block">Importance of school quality?</Label>
                <Select value={formData.schoolImportance} onValueChange={(v) => updateField("schoolImportance", v)}>
                  <SelectTrigger><SelectValue placeholder="Select importance..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Not important">Not important</SelectItem>
                    <SelectItem value="Nice to have">Nice to have</SelectItem>
                    <SelectItem value="Very important">Very important</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Property Condition & Strategy */}
        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Strategy & Condition</h2>
              <p className="text-gray-600">Finalizing your property profile.</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="mb-2 block">Preference for property condition?</Label>
                <Select value={formData.conditionPreference} onValueChange={(v) => updateField("conditionPreference", v)}>
                  <SelectTrigger><SelectValue placeholder="Select condition..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Move-in ready">Move-in ready</SelectItem>
                    <SelectItem value="Light fixer">Light fixer</SelectItem>
                    <SelectItem value="Major renovation">Major renovation</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="mb-2 block">Which describes your approach to this purchase?</Label>
                <Select value={formData.lifestyleVsInvestment} onValueChange={(v) => updateField("lifestyleVsInvestment", v)}>
                  <SelectTrigger><SelectValue placeholder="Select approach..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Lifestyle only">Purely lifestyle decision</SelectItem>
                    <SelectItem value="Primarily lifestyle">Primarily lifestyle, minor investment lean</SelectItem>
                    <SelectItem value="Balanced">Balance of lifestyle and investment</SelectItem>
                    <SelectItem value="Primarily investment">Primarily investment, but will live there</SelectItem>
                    <SelectItem value="Investment only">Purely financial investment decision</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="mb-2 block">Do you plan to rent this property?</Label>
                <Select value={formData.rentalIntent} onValueChange={(v) => updateField("rentalIntent", v)}>
                  <SelectTrigger><SelectValue placeholder="Select intent..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Never">Never</SelectItem>
                    <SelectItem value="Maybe">Maybe in the future</SelectItem>
                    <SelectItem value="Yes">Yes, I plan to rent it out</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg flex gap-3 items-start">
                <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                <p className="text-xs text-blue-700">
                    These answers are used to calculate your personalized "Match Score" for every property listing.
                </p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-8 pt-6 border-t border-gray-100">
          {step > 1 && (
            <Button
              onClick={handleBack}
              variant="outline"
              className="flex items-center gap-2 border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          )}
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`flex-1 flex items-center justify-center gap-2 font-semibold shadow-md transition-all ${
                canProceed() ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-300'
            }`}
          >
            {step === totalSteps ? "Generate Match Scores" : "Continue"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}