import { useState, useEffect } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Filter, Grid, List } from "lucide-react";

export default function Devices() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "all",
    brand: "all",
    usageType: "all",
    search: "",
  });
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const devices = useQuery(api.devices.getDevices, {
    category: filters.category === "all" ? undefined : filters.category,
    brand: filters.brand === "all" ? undefined : filters.brand,
    usageType: filters.usageType === "all" ? undefined : filters.usageType,
    search: filters.search || undefined,
  });

  // Get unique brands from devices
  const brands = devices
    ? [...new Set(devices.map((device) => device.brand))].sort()
    : [];

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "phones", label: "Phones" },
    { value: "laptops", label: "Laptops" },
    { value: "tablets", label: "Tablets" },
    { value: "accessories", label: "Accessories" },
  ];

  const usageTypes = [
    { value: "all", label: "All Usage Types" },
    { value: "study", label: "Study" },
    { value: "gaming", label: "Gaming" },
    { value: "social_media", label: "Social Media" },
    { value: "allrounder", label: "All-rounder" },
    { value: "others", label: "Others" },
  ];

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      category: "all",
      brand: "all",
      usageType: "all",
      search: "",
    });
    setSearchParams({});
  };

  useEffect(() => {
    const category = searchParams.get("category");
    if (category) {
      setFilters((prev) => ({ ...prev, category }));
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Browse Devices</h1>
          <p className="text-lg text-gray-600">
            Find the perfect device for your needs
          </p>
        </div>

        {/* Search and View Controls */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search devices..."
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>

            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${
                  viewMode === "grid" ? "bg-blue-600 text-white" : "bg-white text-gray-600"
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 ${
                  viewMode === "list" ? "bg-blue-600 text-white" : "bg-white text-gray-600"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="mb-6 p-6 bg-white rounded-lg shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange("category", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {categories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Brand
                </label>
                <select
                  value={filters.brand}
                  onChange={(e) => handleFilterChange("brand", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Brands</option>
                  {brands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Usage Type
                </label>
                <select
                  value={filters.usageType}
                  onChange={(e) => handleFilterChange("usageType", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {usageTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>


            </div>

            <div className="mt-4 flex justify-end">
              <button
                onClick={clearFilters}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600">
            {devices === undefined ? "Loading..." : `${devices.length} devices found`}
          </p>
        </div>

        {/* Device Grid/List */}
        {devices === undefined ? (
          <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
                <div className="w-full h-48 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : devices.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No devices found matching your criteria.</p>
            <button
              onClick={clearFilters}
              className="mt-4 text-blue-600 hover:text-blue-800 transition-colors"
            >
              Clear filters to see all devices
            </button>
          </div>
        ) : (
          <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
            {devices.map((device) => (
              <DeviceCard key={device._id} device={device} viewMode={viewMode} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function DeviceCard({ device, viewMode }: { device: any; viewMode: "grid" | "list" }) {
  if (viewMode === "list") {
    return (
      <Link
        to={`/devices/${device._id}`}
        className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
      >
        <div className="flex">
          <div className="w-48 h-32 flex-shrink-0">
            <img
              src={device.imageUrls[0] || "/placeholder-device.jpg"}
              alt={device.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 p-6">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-lg text-gray-900">{device.name}</h3>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
                Available
              </span>
            </div>
            <p className="text-gray-600 mb-4 line-clamp-2">{device.description}</p>
            <div className="flex justify-between items-center">
              <div className="flex gap-4">
                <div>
                  <span className="text-xl font-bold text-blue-600">₹{device.dailyRent}</span>
                  <span className="text-gray-500">/day</span>
                </div>
                <div>
                  <span className="text-xl font-bold text-green-600">₹{device.weeklyRent}</span>
                  <span className="text-gray-500">/week</span>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                <span className="capitalize">{device.category}</span> • {device.brand}
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/devices/${device._id}`}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
    >
      <div className="aspect-w-16 aspect-h-9">
        <img
          src={device.imageUrls[0] || "/placeholder-device.jpg"}
          alt={device.name}
          className="w-full h-48 object-cover"
        />
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg text-gray-900">{device.name}</h3>
          <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
            Available
          </span>
        </div>
        <p className="text-gray-600 mb-4 line-clamp-2">{device.description}</p>
        <div className="flex justify-between items-center mb-4">
          <div>
            <span className="text-2xl font-bold text-blue-600">₹{device.dailyRent}</span>
            <span className="text-gray-500">/day</span>
          </div>
          <div>
            <span className="text-lg font-bold text-green-600">₹{device.weeklyRent}</span>
            <span className="text-gray-500">/week</span>
          </div>
        </div>
        <div className="text-sm text-gray-500">
          <span className="capitalize">{device.category}</span> • {device.brand}
        </div>
      </div>
    </Link>
  );
}
