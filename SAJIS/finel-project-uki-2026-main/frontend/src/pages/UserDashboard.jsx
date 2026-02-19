import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, ShoppingCart, TrendingUp, Activity, Calendar, Award, Loader } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { toast } from "sonner";
import { orderAPI, userAPI } from "../utils/api";

export default function UserDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = JSON.parse(localStorage.getItem("user") || "null");
    
    if (!token || !userData) {
      navigate("/login");
      return;
    }
    setUser(userData);
    
    // Load cart from localStorage
    const cartData = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(cartData);
    
    // Fetch user data from backend
    fetchUserData();
  }, [navigate]);

  const fetchUserData = async () => {
    try {
      // Fetch user orders
      const userOrders = await orderAPI.getMyOrders();
      setOrders(userOrders);
      
      // You can also fetch user profile if needed
      // const profile = await userAPI.getProfile();
      
    } catch (error) {
      console.error("Failed to fetch user data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Mock progress data (you can replace with real data from backend)
  const progressData = stats?.weeklyProgress || [
    { day: "Mon", calories: 2200, protein: 85 },
    { day: "Tue", calories: 2400, protein: 92 },
    { day: "Wed", calories: 2100, protein: 78 },
    { day: "Thu", calories: 2600, protein: 98 },
    { day: "Fri", calories: 2500, protein: 95 },
    { day: "Sat", calories: 2300, protein: 88 },
    { day: "Sun", calories: 2400, protein: 90 }
  ];

  const healthStats = [
    { label: "Days Active", value: stats?.daysActive || "45", icon: Calendar, color: "text-green-600", bg: "bg-green-50" },
    { label: "Calories Today", value: stats?.caloriesToday || "2,400", icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Products Saved", value: cart.length.toString(), icon: ShoppingCart, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Orders", value: orders.length.toString(), icon: Award, color: "text-yellow-600", bg: "bg-yellow-50" }
  ];

  const clearCart = () => {
    localStorage.setItem("cart", "[]");
    setCart([]);
    toast.success("Cart cleared!");
  };

  if (!user) return null;
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-green-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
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
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {healthStats.map((stat) => (
            <div key={stat.label} className={`${stat.bg} p-6 rounded-lg shadow-md`}>
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Calorie Chart */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
              <Activity className="w-5 h-5 text-green-600" />
              <span>Weekly Calorie Intake</span>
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

          {/* Protein Chart */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <span>Weekly Protein Intake (g)</span>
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

        {/* Saved Products / Cart */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center space-x-2">
              <ShoppingCart className="w-6 h-6 text-green-600" />
              <span>Your Saved Products</span>
            </h2>
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
              >
                Clear All
              </button>
            )}
          </div>

          {cart.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {cart.map((product, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 object-cover rounded-md mb-3"
                  />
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

        {/* Recent Orders */}
        {orders.length > 0 && (
          <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Orders</h2>
            <div className="space-y-4">
              {orders.slice(0, 3).map((order) => (
                <div key={order._id} className="border-b pb-4 last:border-0">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold">Order #{order._id.slice(-6)}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">${order.totalAmount}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI Suggestions */}
        <div className="mt-8 bg-gradient-to-r from-green-500 to-blue-500 text-white p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">🤖 Today's AI Recommendation</h2>
          <p className="text-lg mb-4">
            Based on your recent activity, we recommend increasing your iron intake. 
            Try adding more leafy greens and lean proteins to your diet.
          </p>
          <button
            onClick={() => navigate("/products")}
            className="bg-white text-green-600 px-6 py-3 rounded-md font-semibold hover:bg-green-50 transition"
          >
            Browse Recommended Products
          </button>
        </div>
      </div>
    </div>
  );
}