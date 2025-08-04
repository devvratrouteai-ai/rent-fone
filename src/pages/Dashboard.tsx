import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  Eye, 
  Users, 
  Package, 
  ClipboardList,
  Star,
  Upload,
  Calendar,
  TrendingUp,
  DollarSign,
  Smartphone,
  Shield
} from "lucide-react";
import { useState } from "react";

export default function Dashboard() {
  const userProfile = useQuery(api.users.getCurrentUserProfile);
  const providerDevices = useQuery(api.devices.getUserDevices);
  const allRentalRequests = useQuery(api.rentals.getAllRentalRequests);
  const allUsers = useQuery(
    api.users.getAllUsers,
    userProfile?.profile?.role === "admin" ? {} : "skip"
  );
  const allTestimonials = useQuery(
    api.testimonials.getAllTestimonials,
    userProfile?.profile?.role === "admin" ? {} : "skip"
  );
  
  const addDevice = useMutation(api.devices.addDevice);
  const updateDeviceAvailability = useMutation(api.devices.updateDeviceAvailability);
  const updateRentalStatus = useMutation(api.rentals.updateRentalStatus);
  const verifyUser = useMutation(api.users.verifyUser);
  const approveTestimonial = useMutation(api.testimonials.approveTestimonial);
  const generateUploadUrl = useMutation(api.devices.generateUploadUrl);

  const [activeTab, setActiveTab] = useState("overview");
  const [showAddDevice, setShowAddDevice] = useState(false);
  const [editingDevice, setEditingDevice] = useState<any>(null);
  const [deviceFormData, setDeviceFormData] = useState({
    name: "",
    category: "phones" as "phones" | "laptops" | "tablets" | "accessories",
    brand: "",
    model: "",
    description: "",
    dailyRent: "",
    weeklyRent: "",
    condition: "excellent" as "excellent" | "good" | "fair",
    location: "",
    specs: {
      ram: "",
      storage: "",
      battery: "",
      processor: "",
      display: "",
    },
    usageType: "study" as "study" | "gaming" | "social_media" | "allrounder" | "others",
  });
  const [deviceImages, setDeviceImages] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (userProfile === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory">
        <div className="text-center">
          <div className="spinner w-16 h-16 mx-auto mb-4"></div>
          <p className="text-charcoal font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!userProfile?.profile || (userProfile.profile.role !== "provider" && userProfile.profile.role !== "admin")) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory">
        <div className="text-center luxury-card p-12">
          <Shield className="w-16 h-16 text-champagne mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-charcoal mb-4">Access Restricted</h2>
          <p className="text-coolGray">This area is reserved for verified providers and administrators.</p>
        </div>
      </div>
    );
  }

  const handleAddDevice = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Upload images
      const imageIds = [];
      for (const file of deviceImages) {
        const uploadUrl = await generateUploadUrl();
        const result = await fetch(uploadUrl, {
          method: "POST",
          headers: { "Content-Type": file.type },
          body: file,
        });
        const { storageId } = await result.json();
        imageIds.push(storageId);
      }

      await addDevice({
        ...deviceFormData,
        dailyRent: parseInt(deviceFormData.dailyRent),
        weeklyRent: parseInt(deviceFormData.weeklyRent),
        images: imageIds,
      });

      toast.success("Device added successfully!");
      setShowAddDevice(false);
      resetForm();
    } catch (error) {
      toast.error("Failed to add device");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateDevice = async (deviceId: string, updates: any) => {
    try {
      await updateDeviceAvailability({ deviceId: deviceId as any, isAvailable: updates.isAvailable });
      toast.success("Device updated successfully!");
      setEditingDevice(null);
    } catch (error) {
      toast.error("Failed to update device");
    }
  };

  const handleUpdateRentalStatus = async (requestId: string, status: string) => {
    try {
      await updateRentalStatus({ 
        requestId: requestId as any, 
        status: status as any 
      });
      toast.success("Rental status updated!");
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const handleVerifyUser = async (profileId: string, isVerified: boolean) => {
    try {
      await verifyUser({ profileId: profileId as any, isVerified });
      toast.success(`User ${isVerified ? "verified" : "unverified"} successfully!`);
    } catch (error) {
      toast.error("Failed to update verification status");
    }
  };

  const handleApproveTestimonial = async (testimonialId: string, isApproved: boolean) => {
    try {
      await approveTestimonial({ testimonialId: testimonialId as any, isApproved });
      toast.success(`Testimonial ${isApproved ? "approved" : "rejected"} successfully!`);
    } catch (error) {
      toast.error("Failed to update testimonial status");
    }
  };

  const resetForm = () => {
    setDeviceFormData({
      name: "",
      category: "phones",
      brand: "",
      model: "",
      description: "",
      dailyRent: "",
      weeklyRent: "",
      condition: "excellent",
      location: "",
      specs: {
        ram: "",
        storage: "",
        battery: "",
        processor: "",
        display: "",
      },
      usageType: "study",
    });
    setDeviceImages([]);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "status-pending";
      case "approved": return "status-approved";
      case "rejected": return "status-rejected";
      case "active": return "status-active";
      case "completed": return "status-completed";
      default: return "status-completed";
    }
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: TrendingUp },
    ...(userProfile.profile.role === "provider" ? [
      { id: "devices", label: "My Devices", icon: Package },
      { id: "rentals", label: "Rental Requests", icon: ClipboardList },
      { id: "earnings", label: "Earnings", icon: DollarSign },
    ] : []),
    ...(userProfile.profile.role === "admin" ? [
      { id: "users", label: "Users", icon: Users },
      { id: "all-rentals", label: "All Rentals", icon: ClipboardList },
      { id: "testimonials", label: "Testimonials", icon: Star },
    ] : []),
  ];

  return (
    <div className="min-h-screen bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-charcoal mb-2">Provider Dashboard</h1>
              <p className="text-coolGray text-lg">
                Welcome back, <span className="text-champagne font-semibold">{userProfile.profile.name}</span>
              </p>
            </div>
            <div className="luxury-card p-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-charcoal font-medium">Online</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-taupe/30 mb-8">
          <nav className="-mb-px flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-2 border-b-2 font-semibold text-sm flex items-center whitespace-nowrap transition-all duration-300 ${
                    activeTab === tab.id
                      ? "border-champagne text-champagne"
                      : "border-transparent text-coolGray hover:text-charcoal hover:border-taupe"
                  }`}
                >
                  <IconComponent className="w-5 h-5 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {userProfile.profile.role === "provider" && (
                <>
                  <div className="luxury-card p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-coolGray mb-1">Total Devices</p>
                        <p className="text-3xl font-bold text-charcoal">
                          {providerDevices?.length || 0}
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-br from-champagne to-coral rounded-xl flex items-center justify-center">
                        <Package className="w-6 h-6 text-charcoal" />
                      </div>
                    </div>
                  </div>
                  <div className="luxury-card p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-coolGray mb-1">Active Rentals</p>
                        <p className="text-3xl font-bold text-charcoal">
                          {allRentalRequests?.filter(r => r.status === "active").length || 0}
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-br from-coral to-champagne rounded-xl flex items-center justify-center">
                        <ClipboardList className="w-6 h-6 text-charcoal" />
                      </div>
                    </div>
                  </div>
                  <div className="luxury-card p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-coolGray mb-1">Pending Requests</p>
                        <p className="text-3xl font-bold text-charcoal">
                          {allRentalRequests?.filter(r => r.status === "pending").length || 0}
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-br from-champagne to-coral rounded-xl flex items-center justify-center">
                        <Calendar className="w-6 h-6 text-charcoal" />
                      </div>
                    </div>
                  </div>
                  <div className="luxury-card p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-coolGray mb-1">This Month</p>
                        <p className="text-3xl font-bold text-charcoal">₹12,450</p>
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-br from-coral to-champagne rounded-xl flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-charcoal" />
                      </div>
                    </div>
                  </div>
                </>
              )}
              {userProfile.profile.role === "admin" && (
                <>
                  <div className="luxury-card p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-coolGray mb-1">Total Users</p>
                        <p className="text-3xl font-bold text-charcoal">
                          {allUsers?.length || 0}
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-br from-champagne to-coral rounded-xl flex items-center justify-center">
                        <Users className="w-6 h-6 text-charcoal" />
                      </div>
                    </div>
                  </div>
                  <div className="luxury-card p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-coolGray mb-1">All Rentals</p>
                        <p className="text-3xl font-bold text-charcoal">
                          {allRentalRequests?.length || 0}
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-br from-coral to-champagne rounded-xl flex items-center justify-center">
                        <ClipboardList className="w-6 h-6 text-charcoal" />
                      </div>
                    </div>
                  </div>
                  <div className="luxury-card p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-coolGray mb-1">Testimonials</p>
                        <p className="text-3xl font-bold text-charcoal">
                          {allTestimonials?.length || 0}
                        </p>
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-br from-champagne to-coral rounded-xl flex items-center justify-center">
                        <Star className="w-6 h-6 text-charcoal" />
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Quick Actions */}
            <div className="luxury-card p-6">
              <h3 className="text-xl font-bold text-charcoal mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {userProfile.profile.role === "provider" && (
                  <button
                    onClick={() => setShowAddDevice(true)}
                    className="luxury-button flex items-center justify-center p-4 rounded-xl"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Add New Device
                  </button>
                )}
                <button className="luxury-button-outline flex items-center justify-center p-4 rounded-xl">
                  <Eye className="w-5 h-5 mr-2" />
                  View Analytics
                </button>
                <button className="luxury-button-outline flex items-center justify-center p-4 rounded-xl">
                  <Edit className="w-5 h-5 mr-2" />
                  Update Profile
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "devices" && userProfile.profile.role === "provider" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-charcoal">My Devices</h2>
              <button
                onClick={() => setShowAddDevice(true)}
                className="luxury-button flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Device
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {providerDevices?.map((device: any) => (
                <div key={device._id} className="luxury-card overflow-hidden">
                  <div className="relative">
                    <img
                      src={device.imageUrls[0] || "/placeholder-device.jpg"}
                      alt={device.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        device.isApproved ? "status-approved" : "status-pending"
                      }`}>
                        {device.isApproved ? "Approved" : "Pending"}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-bold text-lg text-charcoal">{device.name}</h3>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setEditingDevice(device)}
                          className="text-champagne hover:text-coral p-1 rounded transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>

                      </div>
                    </div>
                    <p className="text-coolGray mb-3 text-sm line-clamp-2">{device.description}</p>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-2xl font-bold text-champagne">₹{device.dailyRent}</span>
                      <span className="text-sm text-coolGray">/day</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        device.isAvailable ? "status-approved" : "status-rejected"
                      }`}>
                        {device.isAvailable ? "Available" : "Rented"}
                      </span>
                      <span className="text-sm text-coolGray capitalize bg-pearl px-2 py-1 rounded-full">
                        {device.condition}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add Device Modal */}
        {showAddDevice && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="luxury-card max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-charcoal mb-6">Add New Device</h2>
                
                <form onSubmit={handleAddDevice} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-charcoal mb-2">
                        Device Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={deviceFormData.name}
                        onChange={(e) => setDeviceFormData({ ...deviceFormData, name: e.target.value })}
                        className="w-full px-4 py-3 border border-taupe/50 rounded-xl bg-pearl focus:outline-none focus:ring-2 focus:ring-champagne focus:border-champagne transition-all duration-300"
                        placeholder="iPhone 14 Pro Max"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-charcoal mb-2">
                        Category *
                      </label>
                      <select
                        required
                        value={deviceFormData.category}
                        onChange={(e) => setDeviceFormData({ ...deviceFormData, category: e.target.value as any })}
                        className="w-full px-4 py-3 border border-taupe/50 rounded-xl bg-pearl focus:outline-none focus:ring-2 focus:ring-champagne focus:border-champagne transition-all duration-300"
                      >
                        <option value="phones">Phones</option>
                        <option value="laptops">Laptops</option>
                        <option value="tablets">Tablets</option>
                        <option value="accessories">Accessories</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-charcoal mb-2">
                        Brand *
                      </label>
                      <input
                        type="text"
                        required
                        value={deviceFormData.brand}
                        onChange={(e) => setDeviceFormData({ ...deviceFormData, brand: e.target.value })}
                        className="w-full px-4 py-3 border border-taupe/50 rounded-xl bg-pearl focus:outline-none focus:ring-2 focus:ring-champagne focus:border-champagne transition-all duration-300"
                        placeholder="Apple"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-charcoal mb-2">
                        Model *
                      </label>
                      <input
                        type="text"
                        required
                        value={deviceFormData.model}
                        onChange={(e) => setDeviceFormData({ ...deviceFormData, model: e.target.value })}
                        className="w-full px-4 py-3 border border-taupe/50 rounded-xl bg-pearl focus:outline-none focus:ring-2 focus:ring-champagne focus:border-champagne transition-all duration-300"
                        placeholder="iPhone 14 Pro Max"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-charcoal mb-2">
                        Daily Rent (₹) *
                      </label>
                      <input
                        type="number"
                        required
                        value={deviceFormData.dailyRent}
                        onChange={(e) => setDeviceFormData({ ...deviceFormData, dailyRent: e.target.value })}
                        className="w-full px-4 py-3 border border-taupe/50 rounded-xl bg-pearl focus:outline-none focus:ring-2 focus:ring-champagne focus:border-champagne transition-all duration-300"
                        placeholder="299"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-charcoal mb-2">
                        Weekly Rent (₹) *
                      </label>
                      <input
                        type="number"
                        required
                        value={deviceFormData.weeklyRent}
                        onChange={(e) => setDeviceFormData({ ...deviceFormData, weeklyRent: e.target.value })}
                        className="w-full px-4 py-3 border border-taupe/50 rounded-xl bg-pearl focus:outline-none focus:ring-2 focus:ring-champagne focus:border-champagne transition-all duration-300"
                        placeholder="1799"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-charcoal mb-2">
                        Condition *
                      </label>
                      <select
                        required
                        value={deviceFormData.condition}
                        onChange={(e) => setDeviceFormData({ ...deviceFormData, condition: e.target.value as any })}
                        className="w-full px-4 py-3 border border-taupe/50 rounded-xl bg-pearl focus:outline-none focus:ring-2 focus:ring-champagne focus:border-champagne transition-all duration-300"
                      >
                        <option value="excellent">Excellent</option>
                        <option value="good">Good</option>
                        <option value="fair">Fair</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-charcoal mb-2">
                        Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={deviceFormData.location}
                        onChange={(e) => setDeviceFormData({ ...deviceFormData, location: e.target.value })}
                        className="w-full px-4 py-3 border border-taupe/50 rounded-xl bg-pearl focus:outline-none focus:ring-2 focus:ring-champagne focus:border-champagne transition-all duration-300"
                        placeholder="Mumbai, Maharashtra"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-charcoal mb-2">
                      Description *
                    </label>
                    <textarea
                      required
                      value={deviceFormData.description}
                      onChange={(e) => setDeviceFormData({ ...deviceFormData, description: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-3 border border-taupe/50 rounded-xl bg-pearl focus:outline-none focus:ring-2 focus:ring-champagne focus:border-champagne transition-all duration-300"
                      placeholder="Describe your device condition, features, and any special notes..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-charcoal mb-2">
                      Device Images * (Max 5 images)
                    </label>
                    <input
                      type="file"
                      required
                      multiple
                      accept="image/*"
                      onChange={(e) => setDeviceImages(Array.from(e.target.files || []))}
                      className="w-full px-4 py-3 border border-taupe/50 rounded-xl bg-pearl focus:outline-none focus:ring-2 focus:ring-champagne focus:border-champagne transition-all duration-300"
                    />
                    <p className="text-xs text-coolGray mt-1">Upload clear, high-quality images of your device</p>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddDevice(false);
                        resetForm();
                      }}
                      className="flex-1 px-6 py-3 border border-taupe rounded-xl text-charcoal hover:bg-pearl transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 luxury-button disabled:opacity-50"
                    >
                      {isSubmitting ? "Adding Device..." : "Add Device"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
