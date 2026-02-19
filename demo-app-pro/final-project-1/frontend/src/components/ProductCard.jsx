import React from "react";
import { ShoppingCart, Flame, Droplet } from "lucide-react";

const ProductCard = ({ product, onAddToCart }) => {
  if (!product) return null;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
      <div className="relative h-48 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-110 transition duration-300"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/400?text=No+Image";
          }}
        />
        {product.badge && (
          <div className="absolute top-2 right-2 px-3 py-1 bg-green-500 text-white text-xs rounded-full">
            {product.badge}
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center space-x-4 mb-3">
          <div className="flex items-center space-x-1 text-sm text-gray-600">
            <Flame className="w-4 h-4 text-orange-500" />
            <span>{product.calories} cal</span>
          </div>
          <div className="flex items-center space-x-1 text-sm text-gray-600">
            <Droplet className="w-4 h-4 text-blue-500" />
            <span>{product.protein}g protein</span>
          </div>
        </div>

        {product.vitamins && product.vitamins.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {product.vitamins.slice(0, 3).map((vitamin, index) => (
              <span key={index} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                {vitamin}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-green-600">${product.price.toFixed(2)}</span>
          <button
            onClick={() => onAddToCart(product)}
            className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition flex items-center space-x-2"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;