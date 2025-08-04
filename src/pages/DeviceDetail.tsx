import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { ArrowLeft, ShoppingCart, Calendar, Phone, MapPin, Star } from "lucide-react";

export default function DeviceDetail() {
  const { id } = useParams<{ id: string }>();
  const device = useQuery(api.devices.getDeviceById, { deviceId: id as any });
  const userProfile = useQuery(api.users.getCurrentUserProfile);
  const addToCart = useMutation(api.cart.addToCart);
  const createRentalRequest = useMutation(api.rentals.createRentalRequest);
  const generateUploadUrl = useMutation(api.devices.generateUploadUrl);

  const [selectedImage, setSelectedImage] = useState(0);
  const [rentalDuration, setRentalDuration] = useState<"daily" | "weekly">("daily");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [showRentForm, setShowRentForm] = useState(false);
  const [rentFormData, setRentFormData] = useState({
    name: userProfile?.profile?.name || "",
    phone: userProfile?.profile?.phone || "",
    message: "",
  });
  const [collegeIdFile, setCollegeIdFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (device === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (device === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Device Not Found</h2>
          <Link to="/devices" className="text-blue-600 hover:text-blue-800">
            Back to Devices
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = async () => {
    if (!startDate || !endDate) {
      toast.error("Please select rental dates");
      return;
    }

    try {
      // Calculate total amount
      const start = new Date(startDate);
      const end = new Date(endDate);
      const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
      const totalAmount = rentalDuration === "daily" ? device.dailyRent * days : device.weeklyRent * Math.ceil(days / 7);

      await addToCart({
        deviceId: device._id,
        startDate,
        endDate,
        totalAmount,
      });
      toast.success("Added to cart!");
    } catch (error) {
      toast.error("Failed to add to cart");
    }
  };

  const handleRentNow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate || !endDate) {
      toast.error("Please select rental dates");
      return;
    }

    setIsSubmitting(true);
    try {
      let collegeIdStorageId = undefined;

      if (collegeIdFile) {
        const uploadUrl = await generateUploadUrl();
        const result = await fetch(uploadUrl, {
          method: "POST",
          headers: { "Content-Type": collegeIdFile.type },
          body: collegeIdFile,
        });
        const { storageId } = await result.json();
        collegeIdStorageId = storageId;
      }

      await createRentalRequest({
        deviceId: device._id,
        customerName: rentFormData.name,
        customerPhone: rentFormData.phone,
        collegeId: collegeIdStorageId,
        rentalDuration,
        startDate,
        endDate,
        message: rentFormData.message,
      });

      toast.success("Rental request submitted!");
      setShowRentForm(false);
    } catch (error) {
      toast.error("Failed to submit rental request");
    } finally {
      setIsSubmitting(false);
    }
  };

  const calculateTotal = () => {
    if (!startDate || !endDate) return 0;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    
    if (rentalDuration === "daily") {
      return device.dailyRent * days;
    } else {
      const weeks = Math.ceil(days / 7);
      return device.weeklyRent * weeks;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          to="/devices"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Devices
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Images */}
          <div>
            <div className="aspect-w-16 aspect-h-12 mb-4">
              <img
                src={device.imageUrls[selectedImage] || "/placeholder-device.jpg"}
                alt={device.name}
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>
            {device.imageUrls.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {device.imageUrls.map((url: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-w-1 aspect-h-1 rounded-lg overflow-hidden ${
                      selectedImage === index ? "ring-2 ring-blue-600" : ""
                    }`}
                  >
                    <img
                      src={url}
                      alt={`${device.name} ${index + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Device Info */}
          <div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <h1 className="text-3xl font-bold text-gray-900">{device.name}</h1>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                  Available
                </span>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div>
                  <span className="text-3xl font-bold text-blue-600">₹{device.dailyRent}</span>
                  <span className="text-gray-500">/day</span>
                </div>
                <div>
                  <span className="text-2xl font-bold text-green-600">₹{device.weeklyRent}</span>
                  <span className="text-gray-500">/week</span>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-700">{device.description}</p>
              </div>

              {/* Specifications */}
              {Object.keys(device.specs).length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-2">Specifications</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(device.specs).map(([key, value]) => {
                      if (!value) return null;
                      return (
                        <div key={key}>
                          <span className="text-sm text-gray-500 capitalize">{key}:</span>
                          <span className="ml-2 text-gray-900">{value || "N/A"}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Provider Info */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Provider Information</h3>
                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-medium">{device.provider.name}</p>

                  </div>
                </div>
                <div className="mt-2 flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-1" />
                  {device.location}
                </div>
              </div>

              {/* Rental Form */}
              {userProfile?.profile?.role === "customer" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Rental Duration
                      </label>
                      <select
                        value={rentalDuration}
                        onChange={(e) => setRentalDuration(e.target.value as "daily" | "weekly")}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Condition
                      </label>
                      <span className="block px-3 py-2 bg-gray-100 rounded-md capitalize">
                        {device.condition}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Start Date
                      </label>
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        End Date
                      </label>
                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        min={startDate || new Date().toISOString().split('T')[0]}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {startDate && endDate && (
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-lg font-semibold text-blue-900">
                        Total: ₹{calculateTotal()}
                      </p>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <button
                      onClick={handleAddToCart}
                      className="flex-1 bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors flex items-center justify-center"
                    >
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      Add to Cart
                    </button>
                    <button
                      onClick={() => setShowRentForm(true)}
                      className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                    >
                      Rent Now
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Rent Now Modal */}
        {showRentForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Request to Rent</h2>
                
                <form onSubmit={handleRentNow} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={rentFormData.name}
                      onChange={(e) => setRentFormData({ ...rentFormData, name: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={rentFormData.phone}
                      onChange={(e) => setRentFormData({ ...rentFormData, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      College ID (Optional)
                    </label>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) => setCollegeIdFile(e.target.files?.[0] || null)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Message (Optional)
                    </label>
                    <textarea
                      value={rentFormData.message}
                      onChange={(e) => setRentFormData({ ...rentFormData, message: e.target.value })}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Any special requirements or questions..."
                    />
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold mb-2">Rental Summary</h3>
                    <p><strong>Device:</strong> {device.name}</p>
                    <p><strong>Duration:</strong> {startDate} to {endDate}</p>
                    <p><strong>Total:</strong> ₹{calculateTotal()}</p>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setShowRentForm(false)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                      {isSubmitting ? "Submitting..." : "Submit Request"}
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
