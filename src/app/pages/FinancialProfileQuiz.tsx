import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { Progress } from "../components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Checkbox } from "../components/ui/checkbox";
import { ArrowLeft, ArrowRight, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import dwlloLogo from "../assets/dwllo-logo.png";

type FPQResponses = {
  primary: string;
  budget: string;
  monthly: string;
  risk: string;
  priority: string;
  timeline: string;
  school: string;
  lean: string;
  rental: string;
};

export function FinancialProfileQuiz() {
  const navigate = useNavigate();

  const [responses, setResponses] = useState<FPQResponses>({
    primary: "",
    budget: "",
    monthly: "",
    risk: "",
    priority: "",
    timeline: "",
    school: "",
    lean: "",
    rental: "",
  });

  function handleChange(field: keyof FPQResponses, value: string) {
    setResponses((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    localStorage.setItem("fpqResponses", JSON.stringify(responses));
    navigate("/property-search");
  }

  const fieldStyle: React.CSSProperties = {
    width: "100%",
    marginTop: "0.7rem",
    padding: "0.95rem 1rem",
    borderRadius: "24px",
    border: "1px solid #dbe3f0",
    background: "#f8fbff",
    color: "#1a2e3f",
    fontSize: "15px",
    outline: "none",
  };

  const questionCardStyle: React.CSSProperties = {
    background: "white",
    border: "1px solid var(--card-border)",
    borderRadius: "24px",
    padding: "1.15rem 1.2rem",
    boxShadow: "0 4px 14px rgba(15, 23, 42, 0.04)",
  };

  return (
    <>
      <div
        style={{
          minHeight: "100vh",
          background: "var(--page-bg-gradient)",
          padding: "3rem 1.25rem",
          fontFamily: "var(--font-family)",
        }}
      >
      <div
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          background: "white",
          borderRadius: "32px",
          padding: "2.5rem",
          boxShadow: "0 12px 35px rgba(15, 23, 42, 0.08)",
          border: "1px solid var(--card-border)",
        }}
      >
        <div style={{ marginBottom: "2rem" }}>
          <h1
            style={{
              fontSize: "4rem",
              marginBottom: "0.5rem",
              color: "#1a2e3f",
              fontWeight: 300,
              fontFamily: "'Cormorant Garamond', serif"
            }}
          >
            Financial Profile Quiz
          </h1>

          <p
            style={{
              color: "#5a7a96",
              fontSize: "0.875rem",
              fontWeight: 300,
              lineHeight: 1.625
            }}
          >
            Answer a few quick questions so BudgetBuddy can personalize your
            property search and match you with listings that fit your goals.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
          <div style={questionCardStyle}>
            <label style={{ fontSize: "0.875rem", color: "#1a2e3f", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              What is your primary reason for buying?
            </label>
            <select
              value={responses.primary}
              onChange={(e) => handleChange("primary", e.target.value)}
              style={fieldStyle}
            >
              <option value="">Select one</option>
              <option value="personal residence">Personal residence</option>
              <option value="investment property">Investment property</option>
              <option value="vacation home">Vacation home</option>
            </select>
          </div>

          <div style={questionCardStyle}>
            <label style={{ fontSize: "0.875rem", color: "#1a2e3f", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              How would you describe your budget situation?
            </label>
            <select
              value={responses.budget}
              onChange={(e) => handleChange("budget", e.target.value)}
              style={fieldStyle}
            >
              <option value="">Select one</option>
              <option value="very tight">
                Very tight - I need to stay well under my max budget
              </option>
              <option value="somewhat tight">
                Somewhat tight - Little room for flexibility
              </option>
              <option value="comfortable">
                Comfortable - I have some wiggle room
              </option>
              <option value="flexible">
                Flexible - I can stretch for the right property
              </option>
              <option value="very flexible">
                Very flexible - Budget is not a primary concern
              </option>
            </select>
          </div>

          <div style={questionCardStyle}>
            <label style={{ fontSize: "0.875rem", color: "#1a2e3f", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              What is your monthly budget range?
            </label>
            <select
              value={responses.monthly}
              onChange={(e) => handleChange("monthly", e.target.value)}
              style={fieldStyle}
            >
              <option value="">Select one</option>
              <option value="<1500">&lt;$1,500</option>
              <option value="1500-2500">$1,500–2,500</option>
              <option value="2500-3500">$2,500–3,500</option>
              <option value="3500+">$3,500+</option>
            </select>
          </div>

          <div style={questionCardStyle}>
            <label style={{ fontSize: "0.875rem", color: "#1a2e3f", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              How comfortable are you with financial risk?
            </label>
            <select
              value={responses.risk}
              onChange={(e) => handleChange("risk", e.target.value)}
              style={fieldStyle}
            >
              <option value="">Select one</option>
              <option value="conservative">Conservative</option>
              <option value="moderate">Moderate</option>
              <option value="aggressive">Aggressive</option>
            </select>
          </div>

          <div style={questionCardStyle}>
            <label style={{ fontSize: "0.875rem", color: "#1a2e3f", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Cash Flow vs Appreciation – If you could only have ONE, which
              would you prioritize?
            </label>
            <select
              value={responses.priority}
              onChange={(e) => handleChange("priority", e.target.value)}
              style={fieldStyle}
            >
              <option value="">Select one</option>
              <option value="strong rental income">Strong rental income</option>
              <option value="high long-term price growth">
                High long-term price growth
              </option>
              <option value="best lifestyle fit">
                Best lifestyle fit (schools, neighborhood, home quality)
              </option>
            </select>
          </div>

          <div style={questionCardStyle}>
            <label style={{ fontSize: "0.875rem", color: "#1a2e3f", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              How long do you realistically plan to own this property?
            </label>
            <select
              value={responses.timeline}
              onChange={(e) => handleChange("timeline", e.target.value)}
              style={fieldStyle}
            >
              <option value="">Select one</option>
              <option value="<3">&lt;3 years</option>
              <option value="3-5">3–5</option>
              <option value="5-10">5–10</option>
              <option value="10+">10+</option>
            </select>
          </div>

          <div style={questionCardStyle}>
            <label style={{ fontSize: "0.875rem", color: "#1a2e3f", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              How important is school quality in your property search?
            </label>
            <select
              value={responses.school}
              onChange={(e) => handleChange("school", e.target.value)}
              style={fieldStyle}
            >
              <option value="">Select one</option>
              <option value="not important">Not important</option>
              <option value="nice to have">Nice to have</option>
              <option value="very important">Very important</option>
            </select>
          </div>

          <div style={questionCardStyle}>
            <label style={{ fontSize: "0.875rem", color: "#1a2e3f", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Lifestyle vs Investment Lean – Which statement best describes your
              approach to this purchase?
            </label>
            <select
              value={responses.lean}
              onChange={(e) => handleChange("lean", e.target.value)}
              style={fieldStyle}
            >
              <option value="purely lifestyle">
                This is purely a lifestyle decision (where I want to live)
              </option>
              <option value="primarily lifestyle">
                Primarily lifestyle, but I want it to be a decent investment
              </option>
              <option value="balanced">
                Balance of lifestyle and investment considerations
              </option>
              <option value="primarily investment">
                Primarily an investment, but I want to enjoy living there
              </option>
              <option value="purely financial">
                This is purely a financial investment decision
              </option>
            </select>
          </div>

          <div style={questionCardStyle}>
            <label style={{ fontSize: "0.875rem", color: "#1a2e3f", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Do you plan to rent this property now or in the future?
            </label>
            <select
              value={responses.rental}
              onChange={(e) => handleChange("rental", e.target.value)}
              style={fieldStyle}
            >
              <option value="">Select one</option>
              <option value="never">Never</option>
              <option value="maybe">Maybe in the future</option>
              <option value="yes">Yes, I plan to rent it out</option>
            </select>
          </div>

          <div style={{ paddingTop: "0.75rem" }}>
            <button
              type="submit"
              style={{
                width: "100%",
                padding: "1rem 1.2rem",
                borderRadius: "9999px",
                border: "none",
                background: "#0f1e2b",
                color: "white",
                fontSize: "1rem",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 10px 24px rgba(26, 110, 245, 0.25)",
              }}
            >
              Continue to Property Search
            </button>
          </div>
        </form>
      </div>
    </div>

    {/* ── FOOTER ── */}
      <footer className="px-8 pt-16 pb-8" style={{ background: "#0f1e2b", color: "#7a9ab8" }}>
        <div className="mx-auto mb-12 grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">
          <div className="space-y-5">
            <img src={dwlloLogo} alt="dwllo" className="h-7 select-none" style={{ filter: "brightness(0) invert(0.7)" }} />
            <p className="text-xs font-light leading-relaxed" style={{ color: "#3a5878" }}>
              Your thoughtful companion for smarter property decisions.
            </p>
            <div className="flex gap-4" style={{ color: "#3a5878" }}>
              <Facebook className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
              <Twitter className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
              <Instagram className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
              <Linkedin className="h-4 w-4 cursor-pointer transition-colors hover:text-slate-300" />
            </div>
          </div>

          {[
            { title: "Company", links: ["Contact Us", "About Us", "Blog", "FAQs"] },
            { title: "Help", links: ["Help Center", "How dwllo Works", "Security Practices", "Editorial Guidelines"] },
            { title: "Legal", links: ["Privacy Policy", "TX Privacy Policy", "Terms of Service", "Data Preferences"] },
          ].map(({ title, links }) => (
            <div key={title}>
              <h4 className="mb-5 text-xs font-medium uppercase tracking-widest" style={{ color: "#5a7a96" }}>{title}</h4>
              <ul className="space-y-3 text-xs font-light" style={{ color: "#3a5878" }}>
                {links.map((l) => (
                  <li key={l}><a href="#" className="transition-colors hover:text-slate-300">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-7xl border-t pt-8 text-center text-xs" style={{ borderColor: "#1a3048", color: "#2a4060" }}>
          © 2026 dwllo. All rights reserved.
        </div>
      </footer>
    </>
  );
}

interface QuizData {
  // Step 1: Basic Info
  firstName: string;
  lastName: string;
  email: string;
  phone: string;

  // Step 2: Employment
  employmentStatus: string;
  employmentYears: string;

  // Step 3: Existing Debts
  hasStudentLoans: boolean;
  hasCreditCardDebt: boolean;
  hasAutoLoan: boolean;

  // Step 4: Preferences
  preferredLocation: string;
  homeType: string;
  mustHaves: string[];
}

interface FinancialProfileQuizProps {
  onComplete?: (data: QuizData) => void;
}

export function FinancialProfileQuizComponent({ onComplete }: FinancialProfileQuizProps) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const [formData, setFormData] = useState<QuizData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    employmentStatus: "",
    employmentYears: "",
    hasStudentLoans: false,
    hasCreditCardDebt: false,
    hasAutoLoan: false,
    preferredLocation: "",
    homeType: "",
    mustHaves: [],
  });

  const updateField = (field: keyof QuizData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleMustHave = (feature: string) => {
    setFormData((prev) => ({
      ...prev,
      mustHaves: prev.mustHaves.includes(feature)
        ? prev.mustHaves.filter((f) => f !== feature)
        : [...prev.mustHaves, feature],
    }));
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.firstName && formData.lastName && formData.email && formData.phone;
      case 2:
        return formData.employmentStatus && formData.employmentYears;
      case 3:
        return true; // Debts are optional
      case 4:
        return formData.preferredLocation && formData.homeType;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Complete the quiz
      if (onComplete) {
        onComplete(formData);
      } else {
        // Default behavior: navigate to property search
        localStorage.setItem("quizData", JSON.stringify(formData));
        navigate("/property-search");
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const progress = (step / totalSteps) * 100;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold text-gray-900">Financial Profile Quiz</h1>
          <span className="text-sm text-gray-500">
            Step {step} of {totalSteps}
          </span>
        </div>
        <Progress value={progress} className="w-full" />
      </div>

      <div className="space-y-6">
        {/* Step 1: Basic Information */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl mb-2 text-gray-900">
                Let's Get Started
              </h2>
              <p className="text-gray-600">
                Tell us a bit about yourself to personalize your experience
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="mb-2 block">First Name</Label>
                <Input
                  placeholder="John"
                  value={formData.firstName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField("firstName", e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-2 block">Last Name</Label>
                <Input
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField("lastName", e.target.value)}
                />
              </div>
            </div>

            <div>
              <Label className="mb-2 block">Email Address</Label>
              <Input
                type="email"
                placeholder="john.doe@email.com"
                value={formData.email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField("email", e.target.value)}
              />
            </div>

            <div>
              <Label className="mb-2 block">Phone Number</Label>
              <Input
                type="tel"
                placeholder="(555) 123-4567"
                value={formData.phone}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField("phone", e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Step 2: Employment */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl mb-2 text-gray-900">
                Employment Information
              </h2>
              <p className="text-gray-600">
                Help us understand your employment situation
              </p>
            </div>

            <div>
              <Label className="mb-2 block">Employment Status</Label>
              <Select
                value={formData.employmentStatus}
                onValueChange={(value: string) => updateField("employmentStatus", value)}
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
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => updateField("employmentYears", e.target.value)}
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
              <div className="flex items-center gap-3 p-4 border border-gray-200 rounded-full">
                <Checkbox
                  id="student-loans"
                  checked={formData.hasStudentLoans}
                  onCheckedChange={(checked: boolean) =>
                    updateField("hasStudentLoans", checked)
                  }
                />
                <Label htmlFor="student-loans" className="cursor-pointer flex-1">
                  I have student loans
                </Label>
              </div>

              <div className="flex items-center gap-3 p-4 border border-gray-200 rounded-full">
                <Checkbox
                  id="credit-card"
                  checked={formData.hasCreditCardDebt}
                  onCheckedChange={(checked: boolean) =>
                    updateField("hasCreditCardDebt", checked)
                  }
                />
                <Label htmlFor="credit-card" className="cursor-pointer flex-1">
                  I carry credit card debt
                </Label>
              </div>

              <div className="flex items-center gap-3 p-4 border border-gray-200 rounded-full">
                <Checkbox
                  id="auto-loan"
                  checked={formData.hasAutoLoan}
                  onCheckedChange={(checked: boolean) =>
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
                onValueChange={(value: string) => updateField("preferredLocation", value)}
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
                onValueChange={(value: string) => updateField("homeType", value)}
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
                    className={`p-3 border-2 rounded-full cursor-pointer transition-colors ${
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
    </div>
  );
}
