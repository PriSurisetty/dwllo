import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { properties } from "../data/properties";
import { mockUserProfile } from "../data/userProfile";
import { PropertyCard } from "../components/PropertyCard";
import { FinancialProfileQuizComponent } from "../pages/FinancialProfileQuiz";
import { UserCircle, CheckCircle, Edit, TrendingUp, Home as HomeIcon, DollarSign } from "lucide-react";
import { Button } from "../components/ui/button";

// Paw print SVG accent used throughout (from Figma branding)
function PawPrint({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse cx="12" cy="8" rx="4" ry="5" />
      <ellipse cx="28" cy="8" rx="4" ry="5" />
      <ellipse cx="6" cy="18" rx="3.5" ry="4.5" />
      <ellipse cx="34" cy="18" rx="3.5" ry="4.5" />
      <path d="M20 14c-7 0-13 5-11 13 1 4 5 8 11 8s10-4 11-8c2-8-4-13-11-13z" />
    </svg>
  );
}

// Organic blob shape (mirrors the Figma blob accents)
function Blob({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M47.5,-61.2C59.9,-51.5,67.2,-35.2,70.3,-18.3C73.4,-1.4,72.3,16.1,64.5,29.9C56.7,43.7,42.2,53.8,26.5,60.1C10.8,66.4,-6.1,68.9,-22.4,64.7C-38.7,60.5,-54.4,49.6,-63.5,34.6C-72.6,19.6,-75.1,0.5,-70.3,-16C-65.5,-32.5,-53.4,-46.4,-39.4,-55.8C-25.4,-65.2,-9.5,-70.1,5.6,-67C20.7,-63.9,35.1,-70.9,47.5,-61.2Z"
        transform="translate(100 100)"
        fill="currentColor"
      />
    </svg>
  );
}

export function Home() {
  const [hasCompletedQuiz, setHasCompletedQuiz] = useState(true);
  const [userProfile] = useState(mockUserProfile);

  const handleQuizComplete = (data: any) => {
    console.log("Quiz completed with data:", data);
    setHasCompletedQuiz(true);
  };

  const recommendedProperties = useMemo(() => {
    if (!hasCompletedQuiz) return [];
    return properties
      .filter((property) => {
        if (property.city !== userProfile.preferredLocation) return false;
        if (userProfile.homeType !== "Any" && property.propertyType !== userProfile.homeType) return false;
        if (userProfile.maxBudget && property.price > userProfile.maxBudget) return false;
        if (userProfile.mustHaves.includes("Good schools") && property.schoolRating < 7) return false;
        if (userProfile.mustHaves.includes("Low crime") && property.crimeRate !== "Low") return false;
        if (userProfile.mustHaves.includes("3+ bedrooms") && property.bedrooms < 3) return false;
        return true;
      })
      .sort((a, b) => {
        const aDiff = Math.abs(a.price - (userProfile.recommendedBudget || 0));
        const bDiff = Math.abs(b.price - (userProfile.recommendedBudget || 0));
        return aDiff - bDiff;
      });
  }, [hasCompletedQuiz, userProfile]);

  if (!hasCompletedQuiz) {
    return (
      <div className="min-h-[calc(100vh-200px)] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h1 className="text-4xl mb-4 text-gray-900">Find Your Perfect Home</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Take our financial profile quiz and we'll match you with properties that fit your budget and lifestyle
          </p>
        </div>
        <FinancialProfileQuizComponent onComplete={handleQuizComplete} />
      </div>
    );
  }

  const dtiRatio = userProfile.debtToIncomeRatio || 0;
  const downPaymentPercent = (userProfile.downPaymentSaved / (userProfile.recommendedBudget || 1)) * 100;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* FINANCIAL PROFILE CARD */}
      <div
        className="relative rounded-2xl overflow-hidden mb-10 text-white"
        style={{ background: "linear-gradient(135deg, #1a6ef5 0%, #1557cc 60%, #0f3f99 100%)" }}
      >
        <Blob className="absolute -top-16 -right-16 w-56 h-56 text-white opacity-[0.07] pointer-events-none" />
        <Blob className="absolute -bottom-20 -left-20 w-64 h-64 text-white opacity-[0.05] pointer-events-none" />
        <PawPrint className="absolute top-6 right-36 w-6 h-6 text-white opacity-10 pointer-events-none" />
        <PawPrint className="absolute bottom-8 right-16 w-5 h-5 text-white opacity-10 pointer-events-none" />

        <div className="relative z-10 p-6 md:p-8">
          {/* Header row */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.15)" }}
              >
                <UserCircle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-white leading-tight">Your Financial Profile</h2>
                <p className="text-blue-200 text-sm">Based on your financial information</p>
              </div>
            </div>

            <button
              onClick={() => setHasCompletedQuiz(false)}
              className="flex items-center gap-2 text-sm font-medium text-white px-4 py-2 rounded-xl transition-all"
              style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.2)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.25)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
            >
              <Edit className="w-4 h-4" />
              Edit Profile
            </button>
          </div>

          {/* Stats tiles */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Annual Income", value: `$${userProfile.annualIncome.toLocaleString()}`, icon: <DollarSign className="w-4 h-4" /> },
              { label: "Credit Score", value: userProfile.creditScore, icon: <TrendingUp className="w-4 h-4" /> },
              { label: "Down Payment", value: `$${userProfile.downPaymentSaved.toLocaleString()}`, icon: <HomeIcon className="w-4 h-4" /> },
              { label: "Recommended Budget", value: `$${userProfile.recommendedBudget?.toLocaleString()}`, icon: <CheckCircle className="w-4 h-4" /> },
            ].map(({ label, value, icon }) => (
              <div
                key={label}
                className="rounded-xl p-4"
                style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.12)" }}
              >
                <div className="flex items-center gap-1.5 mb-1 text-blue-200">
                  {icon}
                  <span className="text-xs">{label}</span>
                </div>
                <p className="text-xl font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>

          {/* Health indicators */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5"
            style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }}
          >
            {[
              {
                label: "Debt-to-Income",
                value: `${dtiRatio.toFixed(1)}%`,
                badge: dtiRatio < 36 ? "Excellent" : dtiRatio < 43 ? "Good" : "High",
                color: dtiRatio < 36 ? "#22c55e" : dtiRatio < 43 ? "#f59e0b" : "#ef4444",
              },
              {
                label: "Down Payment Ready",
                value: `${downPaymentPercent.toFixed(0)}%`,
                badge: downPaymentPercent >= 20 ? "No PMI" : downPaymentPercent >= 10 ? "Good" : "Low",
                color: downPaymentPercent >= 20 ? "#22c55e" : downPaymentPercent >= 10 ? "#f59e0b" : "#ef4444",
              },
              {
                label: "Employment",
                value: `${userProfile.employmentYears} years`,
                badge: "Stable",
                color: "#22c55e",
              },
            ].map(({ label, value, badge, color }) => (
              <div key={label} className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: color }}
                >
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-blue-200 text-xs">{label}</p>
                  <p className="text-white font-medium">
                    {value}{" "}
                    <span className="text-sm font-normal opacity-80">({badge})</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RECOMMENDATIONS HEADER */}
      <div className="flex items-end justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <PawPrint className="w-5 h-5" style={{ color: "#f59e0b" }} />
            <span className="text-sm font-medium uppercase tracking-widest" style={{ color: "#f59e0b" }}>
              Matched for You
            </span>
          </div>
          <h1 className="text-3xl font-semibold text-gray-900">Recommended Properties</h1>
          <p className="text-gray-500 mt-1">
            {recommendedProperties.length} properties match your profile in{" "}
            <span className="font-medium text-gray-700">{userProfile.preferredLocation}</span>
          </p>
        </div>
      </div>

      {/* PROPERTY GRID */}
      {recommendedProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendedProperties.map((property, index) => (
            <Link key={property.id} to={`/property/${property.id}`}>
              <div className="relative group">
                {index === 0 && (
                  <div className="absolute -top-3 -right-3 z-10">
                    <span
                      className="text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg"
                      style={{ background: "linear-gradient(135deg, #f59e0b, #f97316)" }}
                    >
                      🐾 Best Match
                    </span>
                  </div>
                )}
                <PropertyCard property={property} />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <PawPrint className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p className="text-gray-500 text-lg mb-2">No matching properties found.</p>
          <p className="text-gray-400 mb-6 text-sm">Try adjusting your preferences or location.</p>
          <button
            onClick={() => setHasCompletedQuiz(false)}
            className="px-6 py-2.5 rounded-xl text-white text-sm font-medium transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #1a6ef5, #1557cc)" }}
          >
            Update Your Profile
          </button>
        </div>
      )}

      {/* WHY THESE PROPERTIES */}
      {recommendedProperties.length > 0 && (
        <div
          className="mt-10 rounded-2xl p-6 relative overflow-hidden"
          style={{ background: "#f0f6ff", border: "1px solid #dbeafe" }}
        >
          <Blob
            className="absolute -bottom-10 -right-10 w-40 h-40 pointer-events-none"
            style={{ color: "#fef3c7" }}
          />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <PawPrint className="w-5 h-5" style={{ color: "#1a6ef5" }} />
              <h3 className="text-lg font-semibold text-gray-800">Why we picked these</h3>
            </div>
            <ul className="space-y-2.5">
              {[
                `Prices within your budget of $${userProfile.recommendedBudget?.toLocaleString()}`,
                `Located in your preferred area: ${userProfile.preferredLocation}`,
                `Match your must-haves: ${userProfile.mustHaves.join(", ")}`,
                `Monthly payments ~$${((userProfile.recommendedBudget || 0) * 0.007).toFixed(0)} keeps your DTI healthy`,
              ].map((text) => (
                <li key={text} className="flex items-start gap-2.5">
                  <span
                    className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs"
                    style={{ background: "#1a6ef5" }}
                  >
                    ✓
                  </span>
                  <span className="text-gray-700 text-sm">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}