import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { User, Phone, Mail, MapPin, Calendar, Edit, Check, X } from "lucide-react";
import { useState } from "react";

export default function Profile() {
  const userProfile = useQuery(api.users.getCurrentUserProfile);
  const rentalRequests = useQuery(api.rentals.getUserRentalRequests);
  const updateProfile = useMutation(api.users.updateUserProfile);
  const generateUploadUrl = useMutation(api.devices.generateUploadUrl);

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: "",
    phone: "",
  });
  const [collegeIdFile, setCollegeIdFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (userProfile === undefined || rentalRequests === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-beige">
        <div className="text-center">
          <div className="spinner w-16 h-16 mx-auto mb-4"></div>
          <p className="text-charcoal font-medium">Loading profile...</p>
        </div>
      </div>
    );
  }

  const handleEditClick = () => {
    setEditData({
      name: userProfile?.profile?.name || "",
      phone: userProfile?.profile?.phone || "",
    });
    setIsEditing(true);
  };

  const handleSaveProfile = async () => {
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

      await updateProfile({
        name: editData.name,
        phone: editData.phone,
      });

      toast.success("Profile updated successfully!");
      setIsEditing(false);
      setCollegeIdFile(null);
    } catch (error) {
      toast.error("Failed to update profile");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "approved": return "bg-green-100 text-green-800";
      case "rejected": return "bg-red-100 text-red-800";
      case "active": return "bg-blue-100 text-blue-800";
      case "completed": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-charcoal">Profile Information</h2>
                {!isEditing && (
                  <button
                    onClick={handleEditClick}
                    className="text-maroon hover:text-sunset transition-colors p-2 rounded-lg hover:bg-beige"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                )}
              </div>

              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={editData.name}
                      onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      className="w-full px-3 py-2 border border-coolGray/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-maroon"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={editData.phone}
                      onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-coolGray/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-maroon"
                    />
                  </div>

                  {userProfile?.profile?.role === "customer" && (
                    <>


                      <div>
                        <label className="block text-sm font-medium text-charcoal mb-1">
                          Update College ID
                        </label>
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          onChange={(e) => setCollegeIdFile(e.target.files?.[0] || null)}
                          className="w-full px-3 py-2 border border-coolGray/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-maroon"
                        />
                      </div>
                    </>
                  )}

                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveProfile}
                      disabled={isSubmitting}
                      className="flex-1 bg-gradient-to-r from-maroon to-sunset text-beige px-4 py-2 rounded-lg hover:shadow-glow transition-all duration-300 disabled:opacity-50 flex items-center justify-center"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      {isSubmitting ? "Saving..." : "Save"}
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="flex-1 bg-coolGray/20 text-charcoal px-4 py-2 rounded-lg hover:bg-coolGray/30 transition-colors flex items-center justify-center"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <User className="w-5 h-5 text-coolGray" />
                    <div>
                      <p className="text-sm text-coolGray">Name</p>
                      <p className="font-medium text-charcoal">{userProfile?.profile?.name || "Not set"}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-coolGray" />
                    <div>
                      <p className="text-sm text-coolGray">Email</p>
                      <p className="font-medium text-charcoal">{userProfile?.user?.email || "Not set"}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-coolGray" />
                    <div>
                      <p className="text-sm text-coolGray">Phone</p>
                      <p className="font-medium text-charcoal">{userProfile?.profile?.phone || "Not set"}</p>
                    </div>
                  </div>



                  <div className="pt-4 border-t border-coolGray/20">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-coolGray">Role</span>
                      <span className="capitalize font-medium text-maroon">
                        {userProfile?.profile?.role}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm text-coolGray">Verification Status</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        userProfile?.profile?.isVerified 
                          ? "bg-green-100 text-green-800" 
                          : "bg-yellow-100 text-yellow-800"
                      }`}>
                        {userProfile?.profile?.isVerified ? "Verified" : "Pending"}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Rental History */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-charcoal mb-6">Rental History</h2>
              
              {rentalRequests.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 text-coolGray mx-auto mb-4" />
                  <p className="text-coolGray">No rental history yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {rentalRequests.map((request) => (
                    <div key={request._id} className="border border-coolGray/20 rounded-xl p-4 interactive-card">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start space-x-4">
                          <img
                            src={request.device.imageUrls[0] || "/placeholder-device.jpg"}
                            alt={request.device.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div>
                            <h3 className="font-semibold text-charcoal">{request.device.name}</h3>
                            <p className="text-sm text-coolGray">{request.device.brand}</p>
                            <p className="text-sm text-coolGray">
                              {request.startDate} to {request.endDate}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(request.status)}`}>
                            {request.status}
                          </span>
                          <p className="text-lg font-bold text-maroon mt-1">₹{request.totalAmount}</p>
                        </div>
                      </div>
                      
                      {request.notes && (
                        <div className="mt-3 p-3 bg-beige rounded-lg">
                          <p className="text-sm text-charcoal">{request.notes}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
