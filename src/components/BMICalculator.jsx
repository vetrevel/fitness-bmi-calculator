import { useState } from "react";

function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (!height || !weight) {
      alert("Please enter both height and weight");
      return;
    }

    const heightInMeters = height / 100;

    const bmiValue = (
      weight /
      (heightInMeters * heightInMeters)
    ).toFixed(2);

    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setCategory("Underweight");
    } else if (bmiValue < 25) {
      setCategory("Normal Weight");
    } else if (bmiValue < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  const resetCalculator = () => {
    setHeight("");
    setWeight("");
    setBmi("");
    setCategory("");
  };

  const getCategoryColor = () => {
    if (category === "Normal Weight") return "#22c55e";
    if (category === "Underweight") return "#f59e0b";
    return "#ef4444";
  };

  const getHealthTip = () => {
    if (category === "Underweight")
      return "Consider a balanced diet with healthy calories.";
    if (category === "Normal Weight")
      return "Great! Maintain your healthy lifestyle.";
    if (category === "Overweight")
      return "Regular exercise and balanced nutrition are recommended.";
    if (category === "Obese")
      return "Consider consulting a healthcare professional.";
    return "";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "400px",
          background: "#1e293b",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
          color: "white",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "25px",
            fontSize: "2rem",
          }}
        >
          🏋️ BMI Calculator
        </h1>

        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "1px solid #475569",
            fontSize: "16px",
          }}
        />

        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1px solid #475569",
            fontSize: "16px",
          }}
        />

        <button
          onClick={calculateBMI}
          style={{
            width: "100%",
            padding: "12px",
            border: "none",
            borderRadius: "8px",
            background: "#3b82f6",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
            marginBottom: "10px",
          }}
        >
          Calculate BMI
        </button>

        <button
          onClick={resetCalculator}
          style={{
            width: "100%",
            padding: "12px",
            border: "none",
            borderRadius: "8px",
            background: "#64748b",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Reset
        </button>

        {bmi && (
          <div
            style={{
              marginTop: "25px",
              textAlign: "center",
            }}
          >
            <h2>Your BMI: {bmi}</h2>

            <h3
              style={{
                color: getCategoryColor(),
                marginTop: "10px",
              }}
            >
              {category}
            </h3>

            <p
              style={{
                marginTop: "10px",
                color: "#cbd5e1",
                lineHeight: "1.5",
              }}
            >
              {getHealthTip()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default BMICalculator;