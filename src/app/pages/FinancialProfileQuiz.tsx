import { useState } from "react";
import { useNavigate } from "react-router-dom";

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
    borderRadius: "14px",
    border: "1px solid #dbe3f0",
    background: "#f8fbff",
    color: "#1f2937",
    fontSize: "15px",
    outline: "none",
  };

  const questionCardStyle: React.CSSProperties = {
    background: "white",
    border: "1px solid #edf2f7",
    borderRadius: "18px",
    padding: "1.15rem 1.2rem",
    boxShadow: "0 4px 14px rgba(15, 23, 42, 0.04)",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #f8fbff 0%, #f3f6fb 100%)",
        padding: "3rem 1.25rem",
      }}
    >
      <div
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          background: "white",
          borderRadius: "28px",
          padding: "2.5rem",
          boxShadow: "0 12px 35px rgba(15, 23, 42, 0.08)",
          border: "1px solid #eef2f7",
        }}
      >
        <div style={{ marginBottom: "2rem" }}>
          <div
            style={{
              display: "inline-block",
              padding: "0.45rem 0.9rem",
              borderRadius: "999px",
              background: "#eaf2ff",
              color: "#1a6ef5",
              fontSize: "13px",
              fontWeight: 600,
              marginBottom: "1rem",
            }}
          >
            BudgetBuddy Quiz
          </div>

          <h1
            style={{
              fontSize: "2.2rem",
              lineHeight: 1.15,
              marginBottom: "0.75rem",
              color: "#111827",
            }}
          >
            Financial Profile Quiz
          </h1>

          <p
            style={{
              color: "#6b7280",
              fontSize: "1rem",
              lineHeight: 1.6,
              maxWidth: "700px",
            }}
          >
            Answer a few quick questions so BudgetBuddy can personalize your
            property search and match you with listings that fit your goals.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
          <div style={questionCardStyle}>
            <label style={{ fontWeight: 700, color: "#111827", fontSize: "1.05rem" }}>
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
            <label style={{ fontWeight: 700, color: "#111827", fontSize: "1.05rem" }}>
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
            <label style={{ fontWeight: 700, color: "#111827", fontSize: "1.05rem" }}>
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
            <label style={{ fontWeight: 700, color: "#111827", fontSize: "1.05rem" }}>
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
            <label style={{ fontWeight: 700, color: "#111827", fontSize: "1.05rem" }}>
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
            <label style={{ fontWeight: 700, color: "#111827", fontSize: "1.05rem" }}>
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
            <label style={{ fontWeight: 700, color: "#111827", fontSize: "1.05rem" }}>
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
            <label style={{ fontWeight: 700, color: "#111827", fontSize: "1.05rem" }}>
              Lifestyle vs Investment Lean – Which statement best describes your
              approach to this purchase?
            </label>
            <select
              value={responses.lean}
              onChange={(e) => handleChange("lean", e.target.value)}
              style={fieldStyle}
            >
              <option value="">Select one</option>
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
            <label style={{ fontWeight: 700, color: "#111827", fontSize: "1.05rem" }}>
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
                borderRadius: "16px",
                border: "none",
                background: "linear-gradient(135deg, #1a6ef5, #1557cc)",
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
  );
}