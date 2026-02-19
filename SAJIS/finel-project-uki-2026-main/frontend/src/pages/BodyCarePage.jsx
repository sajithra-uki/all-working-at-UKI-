import React, { useState } from "react";
import { bodyCarePlans } from "../data/mockData";
import { Heart, Activity, Droplet, Zap, Clock, Target, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export default function BodyCarePage() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [bmiData, setBmiData] = useState({ weight: "", height: "" });
  const [bmiResult, setBmiResult] = useState(null);

  const healthMetrics = [
    { icon: Heart, label: "Heart Health", color: "text-red-500", bg: "bg-red-50" },
    { icon: Activity, label: "Fitness", color: "text-blue-500", bg: "bg-blue-50" },
    { icon: Droplet, label: "Hydration", color: "text-cyan-500", bg: "bg-cyan-50" },
    { icon: Zap, label: "Energy", color: "text-yellow-500", bg: "bg-yellow-50" }
  ];

  const calculateBMI = (e) => {
    e.preventDefault();
    const weight = parseFloat(bmiData.weight);
    const height = parseFloat(bmiData.height) / 100; // convert cm to m
    
    if (weight && height) {
      const bmi = (weight / (height * height)).toFixed(1);
      let category = "";
      let recommendation = "";
      
      if (bmi < 18.5) {
        category = "Underweight";
        recommendation = "You may need to gain weight. Consider our Weight Gain Program.";
      } else if (bmi >= 18.5 && bmi < 25) {
        category = "Normal weight";
        recommendation = "Great! Maintain your healthy weight with balanced nutrition.";
      } else if (bmi >= 25 && bmi < 30) {
        category = "Overweight";
        recommendation = "Consider a balanced diet and regular exercise.";
      } else {
        category = "Obese";
        recommendation = "Consult with a healthcare professional for a weight management plan.";
      }
      
      setBmiResult({ bmi, category, recommendation });
      toast.success("BMI calculated successfully!");
    }
  };

  const enrollInPlan = (plan) => {
    setSelectedPlan(plan);
    toast.success(`Enrolled in ${plan.title}!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Body Care & Nutrition Plans</h1>
          <p className="text-xl text-blue-100">
            Personalized meal plans and health guidance for your wellness journey
          </p>
        </div>
      </section>

      {/* Health Metrics */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Track Your Health Metrics
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {healthMetrics.map(({ icon: Icon, label, color, bg }) => (
              <div key={label} className={`${bg} p-6 rounded-lg text-center hover:shadow-lg transition`}>
                <Icon className={`w-12 h-12 ${color} mx-auto mb-3`} />
                <h3 className="font-bold text-gray-800">{label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BMI Calculator */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              BMI Calculator
            </h2>
            
            <form onSubmit={calculateBMI} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={bmiData.weight}
                    onChange={(e) => setBmiData({ ...bmiData, weight: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your weight"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={bmiData.height}
                    onChange={(e) => setBmiData({ ...bmiData, height: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your height"
                    required
                  />
                </div>
              </div>
              
              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-3 rounded-md hover:bg-blue-600 transition font-semibold"
              >
                Calculate BMI
              </button>
            </form>

            {bmiResult && (
              <div className="mt-6 p-6 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <div className="text-center mb-4">
                  <div className="text-5xl font-bold text-blue-600 mb-2">
                    {bmiResult.bmi}
                  </div>
                  <div className="text-xl font-semibold text-gray-800">
                    {bmiResult.category}
                  </div>
                </div>
                <p className="text-gray-700 text-center">
                  {bmiResult.recommendation}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Nutrition Plans */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
            Personalized Nutrition Plans
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Choose a structured program designed for your health goals
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {bodyCarePlans.map((plan) => (
              <div
                key={plan.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
              >
                <div className="relative h-48">
                  <img
                    src={plan.image}
                    alt={plan.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-blue-500 text-white rounded-full text-sm">
                    {plan.difficulty}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {plan.title}
                  </h3>
                  
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{plan.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <Target className="w-4 h-4" />
                      <span>{plan.calories}</span>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4">{plan.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-2">What's Included:</h4>
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => enrollInPlan(plan)}
                    className={`w-full py-3 rounded-md font-semibold transition ${
                      selectedPlan?.id === plan.id
                        ? "bg-green-500 text-white"
                        : "bg-blue-500 text-white hover:bg-blue-600"
                    }`}
                  >
                    {selectedPlan?.id === plan.id ? "✓ Enrolled" : "Enroll Now"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-12 bg-gradient-to-r from-green-500 to-blue-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">
            Essential Health Tips
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">💧 Stay Hydrated</h3>
              <p>Drink at least 8 glasses of water daily to maintain optimal body function and energy levels.</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">🏃 Regular Exercise</h3>
              <p>Combine nutrition with 30 minutes of physical activity daily for best results.</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">😴 Quality Sleep</h3>
              <p>Get 7-9 hours of quality sleep to support recovery and metabolic health.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}