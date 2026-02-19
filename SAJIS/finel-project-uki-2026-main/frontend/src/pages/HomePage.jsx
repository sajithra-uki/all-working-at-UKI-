import React, { useState } from "react";
import { Link } from "react-router-dom";
import AISearch from "../components/AISearch";
import ProductCard from "../components/ProductCard";
import { getAIRecommendation } from "../data/mockData";
import { Sparkles, Heart, Shield, TrendingUp, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import ImageWithFallback from "../components/figma/ImageWithFallback";

export default function HomePage() {
  const [searchResults, setSearchResults] = useState(null);

  const handleSearch = (query) => {
    const results = getAIRecommendation(query);
    setSearchResults(results);
    toast.success("AI Analysis Complete!");
  };

  const handleAddToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-10
     via-white to-blue-40">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-400 via-green-500 to-green-600 text-white py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4">
              Fight Malnutrition with AI-Powered Nutrition
            </h1>
            <p className="text-xl text-green-100 mb-8">
              Get personalized food recommendations based on your health symptoms and needs
            </p>
          </div>

          {/* AI Search */}
          <AISearch onSearch={handleSearch} />
        </div>

        {/* Decorative Food Images */}
        <div className="absolute top-10 left-10 w-32 h-32 rounded-full overflow-hidden opacity-30 shadow-2xl">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1588505617603-f80b72bf8f24?w=400"
            alt="Fresh vegetables and fruits"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full overflow-hidden opacity-30 shadow-2xl">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1642076099119-e228cdadef03?w=400"
            alt="Organic fresh fruits"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Search Results */}
      {searchResults && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg mb-8">
              <div className="flex items-start space-x-3">
                <Sparkles className="w-6 h-6 text-green-600 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    AI Analysis: {searchResults.condition}
                  </h2>
                  <p className="text-gray-700 mb-4">{searchResults.recommendation}</p>
                  
                  <div className="bg-white p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-800 mb-2">Health Tips:</h3>
                    <ul className="space-y-1">
                      {searchResults.tips.map((tip, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-green-500">✓</span>
                          <span className="text-gray-700">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mb-6">
              Recommended Products for You
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {searchResults.products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-16 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Choose SAJIS?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI-Powered Analysis</h3>
              <p className="text-gray-600">
                Advanced AI analyzes your symptoms and recommends personalized nutrition plans
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Malnutrition Recovery</h3>
              <p className="text-gray-600">
                Specialized programs designed to help you recover from malnutrition safely
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Guidance</h3>
              <p className="text-gray-600">
                Nutritional information backed by health professionals and scientific research
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Malnutrition Awareness Section */}
      <section className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <TrendingUp className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">
              Understanding Malnutrition
            </h2>
            <p className="text-xl mb-6 max-w-3xl mx-auto">
              Malnutrition affects millions worldwide. It's not just about eating less - 
              it's about not getting the right nutrients your body needs to function properly.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                <h3 className="text-2xl font-bold mb-2">820M+</h3>
                <p>People affected by hunger globally</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                <h3 className="text-2xl font-bold mb-2">45%</h3>
                <p>Child deaths linked to malnutrition</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                <h3 className="text-2xl font-bold mb-2">2B+</h3>
                <p>People with micronutrient deficiencies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="py-16 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              to="/products"
              className="group bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-lg hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    Browse Products
                  </h3>
                  <p className="text-gray-600">
                    Explore our full catalog of nutritious foods
                  </p>
                </div>
                <ArrowRight className="w-8 h-8 text-green-600 group-hover:translate-x-2 transition" />
              </div>
            </Link>

            <Link
              to="/body-care"
              className="group bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-lg hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    Body Care Plans
                  </h3>
                  <p className="text-gray-600">
                    Personalized nutrition and fitness programs
                  </p>
                </div>
                <ArrowRight className="w-8 h-8 text-blue-600 group-hover:translate-x-2 transition" />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}