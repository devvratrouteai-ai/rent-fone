import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Trash2, ShoppingBag, Calendar, CreditCard } from "lucide-react";
import { useState, useEffect } from "react";

export default function Cart() {
  const cartItems = useQuery(api.cart.getCartItems);
  const userProfile = useQuery(api.users.getCurrentUserProfile);
  const removeFromCart = useMutation(api.cart.removeFromCart);
  const clearCart = useMutation(api.cart.clearCart);
  const createRentalRequestsFromCart = useMutation(api.rentals.createRentalRequestsFromCart);
  const generateUploadUrl = useMutation(api.devices.generateUploadUrl);

  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutData, setCheckoutData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [collegeIdFile, setCollegeIdFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (userProfile?.profile) {
      setCheckoutData({
        name: userProfile.profile.name || "",
        phone: userProfile.profile.phone || "",
        message: "",
      });
    }
  }, [userProfile]);

  const handleRemoveItem = async (cartItemId: string) => {
    try {
      await removeFromCart({ cartItemId: cartItemId as any });
      toast.success("Item removed from cart");
    } catch (error) {
      toast.error("Failed to remove item");
    }
  };

  const handleClearCart = async () => {
    try {
      await clearCart();
      toast.success("Cart cleared");
    } catch (error) {
      toast.error("Failed to clear cart");
    }
  };

  const calculateTotal = () => {
    if (!cartItems) return 0;
    return cartItems.reduce((total, item) => {
      return total + item.totalAmount;
    }, 0);
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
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

      await createRentalRequestsFromCart({
        customerName: checkoutData.name,
        customerPhone: checkoutData.phone,
        collegeId: collegeIdStorageId,
        message: checkoutData.message,
      });

      toast.success("Rental requests submitted successfully!");
      setShowCheckout(false);
    } catch (error) {
      toast.error("Failed to submit rental requests");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-beige">
        <div className="text-center">
          <div className="spinner w-16 h-16 mx-auto mb-4"></div>
          <p className="text-charcoal font-medium">Loading cart...</p>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <ShoppingBag className="w-16 h-16 text-coolGray mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-charcoal mb-4">Your cart is empty</h2>
            <p className="text-coolGray mb-8">Add some devices to get started</p>
            <Link
              to="/devices"
              className="interactive-button bg-gradient-to-r from-maroon to-sunset text-beige px-6 py-3 rounded-xl font-semibold hover:shadow-glow-lg transition-all duration-300"
            >
              Browse Devices
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-charcoal">Shopping Cart</h1>
          <button
            onClick={handleClearCart}
            className="text-maroon hover:text-sunset transition-colors font-medium"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item._id} className="bg-white rounded-2xl shadow-lg p-6 interactive-card">
                <div className="flex items-start gap-4">
                  <img
                    src={item.device.imageUrls[0] || "/placeholder-device.jpg"}
                    alt={item.device.name}
                    className="w-24 h-24 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-charcoal mb-2">
                      {item.device.name}
                    </h3>
                    <p className="text-coolGray mb-2">{item.device.description}</p>
                    <div className="flex items-center gap-4 text-sm text-coolGray">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {item.startDate} to {item.endDate}
                      </span>
                      <span className="capitalize bg-beige px-2 py-1 rounded-full text-xs">
                        Rental
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-maroon mb-2">
                      ₹{item.totalAmount}
                      <span className="text-sm text-coolGray">/total</span>
                    </div>
                    <button
                      onClick={() => handleRemoveItem(item._id)}
                      className="text-maroon hover:text-sunset transition-colors p-2 rounded-lg hover:bg-beige"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <h2 className="text-xl font-bold text-charcoal mb-4">Order Summary</h2>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-coolGray">Items ({cartItems.length})</span>
                  <span className="font-medium">₹{calculateTotal()}</span>
                </div>
                <div className="border-t border-coolGray/20 pt-2">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-maroon">₹{calculateTotal()}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowCheckout(true)}
                className="w-full interactive-button bg-gradient-to-r from-maroon to-sunset text-beige py-3 rounded-xl font-semibold hover:shadow-glow-lg transition-all duration-300 flex items-center justify-center"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                Proceed to Checkout
              </button>

              <p className="text-sm text-coolGray mt-4 text-center">
                All rentals are subject to provider approval
              </p>
            </div>
          </div>
        </div>

        {/* Checkout Modal */}
        {showCheckout && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-2xl font-bold text-charcoal mb-4">Checkout</h2>
                
                <form onSubmit={handleCheckout} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={checkoutData.name}
                      onChange={(e) => setCheckoutData({ ...checkoutData, name: e.target.value })}
                      className="w-full px-3 py-2 border border-coolGray/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-maroon"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={checkoutData.phone}
                      onChange={(e) => setCheckoutData({ ...checkoutData, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-coolGray/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-maroon"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                      College ID (Optional)
                    </label>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) => setCollegeIdFile(e.target.files?.[0] || null)}
                      className="w-full px-3 py-2 border border-coolGray/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-maroon"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-1">
                      Message (Optional)
                    </label>
                    <textarea
                      value={checkoutData.message}
                      onChange={(e) => setCheckoutData({ ...checkoutData, message: e.target.value })}
                      rows={3}
                      className="w-full px-3 py-2 border border-coolGray/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-maroon"
                      placeholder="Any special requirements..."
                    />
                  </div>

                  <div className="p-4 bg-beige rounded-lg">
                    <h3 className="font-semibold mb-2">Order Summary</h3>
                    <p><strong>Items:</strong> {cartItems.length}</p>
                    <p><strong>Total:</strong> ₹{calculateTotal()}</p>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setShowCheckout(false)}
                      className="flex-1 px-4 py-2 border border-coolGray/30 rounded-lg text-charcoal hover:bg-beige transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-maroon to-sunset text-beige rounded-lg hover:shadow-glow transition-all duration-300 disabled:opacity-50"
                    >
                      {isSubmitting ? "Submitting..." : "Submit Requests"}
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
