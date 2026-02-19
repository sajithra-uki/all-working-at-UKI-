import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Search, 
  Filter, 
  SlidersHorizontal,
  X,
  ShoppingCart,
  Leaf,
  Beef,
  Apple,
  Milk,
  Coffee,
  Eye,
  Package,
  Carrot,
  Wheat,
  Egg,
  Citrus
} from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/mockData";
import { toast } from "sonner";

export default function ProductsPage() {
  const navigate = useNavigate();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 50 });
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("default");
  const [cartCount, setCartCount] = useState(0);

  // Categories with icons
  const categories = [
    { id: "all", name: "All Products", icon: Package },
    { id: "vegetables", name: "Vegetables", icon: Carrot },
    { id: "fruits", name: "Fruits", icon: Apple },
    { id: "proteins", name: "Proteins", icon: Beef },
    { id: "dairy", name: "Dairy", icon: Milk },
    { id: "breakfast", name: "Breakfast", icon: Coffee },
    { id: "grains", name: "Grains", icon: Wheat },
    { id: "eggs", name: "Eggs", icon: Egg },
    { id: "citrus", name: "Citrus", icon: Citrus },
    { id: "snacks", name: "Snacks", icon: Package },
  ];

  // Initialize products
  useEffect(() => {
    if (products && Array.isArray(products)) {
      setFilteredProducts(products);
    }
  }, []);

  // Update cart count
  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartCount(cart.length);

    const handleCartUpdate = () => {
      const updatedCart = JSON.parse(localStorage.getItem("cart") || "[]");
      setCartCount(updatedCart.length);
    };

    window.addEventListener("storage", handleCartUpdate);
    return () => window.removeEventListener("storage", handleCartUpdate);
  }, []);

  // Filter and sort products
  useEffect(() => {
    if (!products || !Array.isArray(products)) return;

    let result = [...products];

    if (searchTerm) {
      result = result.filter(product =>
        product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.vitamins?.some(v => v?.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (selectedCategory !== "all") {
      result = result.filter(product => product.category === selectedCategory);
    }

    result = result.filter(
      product => product.price >= priceRange.min && product.price <= priceRange.max
    );

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(result);
  }, [searchTerm, selectedCategory, priceRange, sortBy]);

  const handleAddToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    setCartCount(cart.length);
    toast.success(`${product.name} added to cart!`);
  };

  const handleQuickView = (product) => {
    toast.info(`${product.name}`, {
      description: `$${product.price} | ${product.calories} cal | ${product.protein}g protein`
    });
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setPriceRange({ min: 0, max: 50 });
    setSortBy("default");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold mb-4">Organic Products</h1>
              <p className="text-xl text-green-100">Fresh, natural, and healthy foods</p>
            </div>
            <div className="relative cursor-pointer" onClick={() => navigate("/dashboard")}>
              <ShoppingCart className="w-10 h-10" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-sm w-6 h-6 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter Bar */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500"
            >
              <option value="default">Sort by</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden px-4 py-2 bg-gray-100 rounded-md"
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>

          {/* Filters */}
          <div className={`mt-4 ${showFilters ? 'block' : 'hidden md:block'}`}>
            <div className="border-t pt-4">
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`p-2 rounded-md text-left ${
                      selectedCategory === cat.id ? 'bg-green-100 text-green-700' : 'hover:bg-gray-100'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="relative group">
                <ProductCard product={product} onAddToCart={handleAddToCart} />
                <button
                  onClick={() => handleQuickView(product)}
                  className="absolute top-2 left-2 bg-white p-2 rounded-full shadow opacity-0 group-hover:opacity-100 transition"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">No products found</p>
            <button onClick={clearFilters} className="mt-4 text-green-600 hover:underline">
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}