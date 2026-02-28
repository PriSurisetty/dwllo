import { useNavigate } from "react-router-dom";
import { FinancialProfileQuiz } from "../components/FinancialProfileQuiz";

export function Quiz() {
  const navigate = useNavigate();

  const handleQuizComplete = (data: any) => {
    console.log("Quiz completed with data:", data);
    // In real implementation, this would save to Supabase and update state
    // For now, navigate to dashboard to show results
    navigate("/dashboard");
  };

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
