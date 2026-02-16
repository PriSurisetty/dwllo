import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { properties } from "../data/properties";
import { mockUserProfile } from "../data/userProfile";
import { PropertyCard } from "../components/PropertyCard";
import { FinancialProfileQuiz } from "../components/FinancialProfileQuiz";
import { UserCircle, CheckCircle, Edit } from "lucide-react";
import { Button } from "../components/ui/button";

export function Home() {
  const [hasCompletedQuiz, setHasCompletedQuiz] = useState(true); // Set to true to show results, false to show quiz
  const [userProfile] = useState(mockUserProfile);

  const handleQuizComplete = (data: any) => {
    console.log("Quiz completed with data:", data);
    // In real implementation, this would save to Supabase and update state
    setHasCompletedQuiz(true);
  };

  // Calculate recommended properties based on financial profile
  const recommendedProperties = useMemo(() => {
    if (!hasCompletedQuiz) return [];

    return properties
      .filter((property) => {
        // Match location preference
        if (property.city !== userProfile.preferredLocation) return false;

        // Match property type
        if (
          userProfile.homeType !== "Any" &&
          property.propertyType !== userProfile.homeType
        ) {
          return false;
        }

        // Price within recommended budget
        if (
          userProfile.maxBudget &&
          property.price > userProfile.maxBudget
        ) {
          return false;
        }

        // Match must-haves
        if (userProfile.mustHaves.includes("Good schools") && property.schoolRating < 7) {
          return false;
        }
        if (userProfile.mustHaves.includes("Low crime") && property.crimeRate !== "Low") {
          return false;
        }
        if (userProfile.mustHaves.includes("3+ bedrooms") && property.bedrooms < 3) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        // Sort by how well it matches budget (closer to recommended budget is better)
        const aDiff = Math.abs(a.price - (userProfile.recommendedBudget || 0));
        const bDiff = Math.abs(b.price - (userProfile.recommendedBudget || 0));
        return aDiff - bDiff;
      });
  }, [hasCompletedQuiz, userProfile]);

  if (!hasCompletedQuiz) {
    return (
      <div className="min-h-[calc(100vh-200px)] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h1 className="text-4xl mb-4 text-gray-900">
            Find Your Perfect Home
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Take our financial profile quiz and we'll match you with properties
            that fit your budget and lifestyle
          </p>
        </div>

        <FinancialProfileQuiz onComplete={handleQuizComplete} />
      </div>
    );
  }

  // Calculate affordability metrics
  const dtiRatio = userProfile.debtToIncomeRatio || 0;
  const downPaymentPercent =
    ((userProfile.downPaymentSaved / (userProfile.recommendedBudget || 1)) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Financial Profile Summary */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 mb-8 text-white">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <UserCircle className="w-8 h-8" />
              <div>
                <h2 className="text-2xl">Your Financial Profile</h2>
                <p className="text-blue-100 text-sm">
                  Based on your financial information
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
              <div>
                <p className="text-blue-200 text-sm mb-1">Annual Income</p>
                <p className="text-xl">
                  ${userProfile.annualIncome.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-blue-200 text-sm mb-1">Credit Score</p>
                <p className="text-xl">{userProfile.creditScore}</p>
              </div>
              <div>
                <p className="text-blue-200 text-sm mb-1">Down Payment</p>
                <p className="text-xl">
                  ${userProfile.downPaymentSaved.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-blue-200 text-sm mb-1">Recommended Budget</p>
                <p className="text-xl">
                  ${userProfile.recommendedBudget?.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <Button
            variant="outline"
            className="bg-white text-blue-600 hover:bg-blue-50 border-0"
            onClick={() => setHasCompletedQuiz(false)}
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        </div>

        {/* Financial Health Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-blue-500">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                dtiRatio < 36
                  ? "bg-green-500"
                  : dtiRatio < 43
                  ? "bg-yellow-500"
                  : "bg-red-500"
              }`}
            >
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-blue-100">Debt-to-Income Ratio</p>
              <p className="text-lg">
                {dtiRatio.toFixed(1)}%{" "}
                {dtiRatio < 36 ? "(Excellent)" : dtiRatio < 43 ? "(Good)" : "(High)"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                downPaymentPercent >= 20
                  ? "bg-green-500"
                  : downPaymentPercent >= 10
                  ? "bg-yellow-500"
                  : "bg-red-500"
              }`}
            >
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-blue-100">Down Payment Ready</p>
              <p className="text-lg">
                {downPaymentPercent.toFixed(0)}%{" "}
                {downPaymentPercent >= 20
                  ? "(No PMI)"
                  : downPaymentPercent >= 10
                  ? "(Good)"
                  : "(Low)"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm text-blue-100">Employment</p>
              <p className="text-lg">
                {userProfile.employmentYears} years (Stable)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations Header */}
      <div className="mb-8">
        <h1 className="text-4xl mb-2 text-gray-900">
          Recommended for You
        </h1>
        <p className="text-gray-600">
          {recommendedProperties.length} properties match your financial profile
          and preferences in {userProfile.preferredLocation}
        </p>
      </div>

      {/* Property Grid */}
      {recommendedProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendedProperties.map((property, index) => (
            <Link key={property.id} to={`/property/${property.id}`}>
              <div className="relative">
                {index === 0 && (
                  <div className="absolute -top-3 -right-3 z-10">
                    <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm shadow-lg">
                      Best Match
                    </span>
                  </div>
                )}
                <PropertyCard property={property} />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <p className="text-gray-500 text-lg mb-4">
            No properties match your current criteria.
          </p>
          <p className="text-gray-600 mb-6">
            Try adjusting your preferences or location
          </p>
          <Button onClick={() => setHasCompletedQuiz(false)}>
            Update Your Profile
          </Button>
        </div>
      )}

      {/* Why These Properties */}
      {recommendedProperties.length > 0 && (
        <div className="mt-12 bg-blue-50 rounded-xl p-6 border border-blue-100">
          <h3 className="text-xl mb-3 text-gray-900">
            Why we recommend these properties
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">✓</span>
              <span>
                Prices are within your recommended budget of $
                {userProfile.recommendedBudget?.toLocaleString()}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">✓</span>
              <span>
                Located in your preferred area: {userProfile.preferredLocation}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">✓</span>
              <span>
                Match your must-have features:{" "}
                {userProfile.mustHaves.join(", ")}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-1">✓</span>
              <span>
                Monthly payments estimated at {((userProfile.recommendedBudget || 0) * 0.007).toFixed(0)} will keep
                your debt-to-income ratio healthy
              </span>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}
