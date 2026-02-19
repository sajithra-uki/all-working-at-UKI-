import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, ShoppingCart, TrendingUp, Activity, Calendar, Award } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { toast } from "sonner";

export default function UserDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user") || "null");
    if (!userData) {
      navigate("/login");
      return;
    }
    setUser(userData);

    const cartData = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(cartData);
  }, [navigate]);

  const progressData = [
    { day: "Mon", calories: 2200, protein: 85 },
    { day: "Tue", calories: 2400, protein: 92 },
    { day: "Wed", calories: 2100, protein: 78 },
    { day: "Thu", calories: 2600, protein: 98 },
    { day: "Fri", calories: 2500, protein: 95 },
    { day: "Sat", calories: 2300, protein: 88 },
    { day: "Sun", calories: 2400, protein: 90 }
  ];

  const healthStats = [
    { label: "Days Active", value: "45", icon: Calendar, color: "text-green-600", bg: "bg-green-50" },
    { label: "Calories Today", value: "2,400", icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Products Saved", value: cart.length.toString(), icon: ShoppingCart, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Achievements", value: "12", icon: Award, color: "text-yellow-600", bg: "bg-yellow-50" }
  ];

  const clearCart = () => {
    localStorage.setItem("cart", "[]");
    setCart([]);
    toast.success("Cart cleared!");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Welcome, {user.name}!</h1>
              <p className="text-green-100">Your personalized nutrition dashboard</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {healthStats.map((stat) => (
            <div key={stat.label} className={`${stat.bg} p-6 rounded-lg shadow-md`}>
              <stat.icon className={`w-8 h-8 ${stat.color} mb-2`} />
              <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <Activity className="w-5 h-5 text-green-600 mr-2" />
              Weekly Calorie Intake
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="calories" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 text-blue-600 mr-2" />
              Weekly Protein Intake (g)
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="protein" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center">
              <ShoppingCart className="w-6 h-6 text-green-600 mr-2" />
              Your Saved Products
            </h2>
            {cart.length > 0 && (
              <button onClick={clearCart} className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600">
                Clear All
              </button>
            )}
          </div>

          {cart.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {cart.map((product, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <img src={product.image} alt={product.name} className="w-full h-32 object-cover rounded-md mb-3" />
                  <h3 className="font-semibold text-gray-800">{product.name}</h3>
                  <p className="text-green-600 font-bold">${product.price}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No saved products yet</p>
              <p className="text-gray-400 mt-2">Start adding products from the Products page!</p>
            </div>
          )}
        </div>

        <div className="mt-8 bg-gradient-to-r from-green-500 to-blue-500 text-white p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">🤖 Today's AI Recommendation</h2>
          <p className="text-lg mb-4">
            Based on your activity, increase your iron intake with leafy greens and lean proteins.
          </p>
          <button
            onClick={() => navigate("/products")}
            className="bg-white text-green-600 px-6 py-3 rounded-md font-semibold hover:bg-green-50"
          >
            Browse Products
          </button>
        </div>
      </div>
    </div>
  );
}