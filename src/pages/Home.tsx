import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Link } from "react-router-dom";
import { Star, ArrowRight, Smartphone, Zap, Shield, Clock, Plus } from "lucide-react";

export default function Home() {
  const featuredDevices = useQuery(api.devices.getFeaturedDevices);
  const testimonials = useQuery(api.testimonials.getTestimonials);

  const features = [
    { 
      icon: Smartphone, 
      title: "Premium Devices", 
      description: "iPhone, Samsung, OnePlus & more",
      color: "from-pink-500 to-purple-600"
    },
    { 
      icon: Zap, 
      title: "Instant Delivery", 
      description: "Get your phone within hours",
      color: "from-purple-500 to-pink-600"
    },
    { 
      icon: Shield, 
      title: "Fully Insured", 
      description: "Complete damage protection",
      color: "from-pink-500 to-slate-700"
    },
    { 
      icon: Clock, 
      title: "Flexible Duration", 
      description: "Daily, weekly, monthly plans",
      color: "from-purple-500 to-slate-700"
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white py-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-pink-500 rounded-full opacity-10 animate-pulse"></div>
          <div className="absolute top-32 right-20 w-24 h-24 bg-purple-500 rounded-full opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-pink-500 rounded-full opacity-15 animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mb-8">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                Rent Fone
              </h1>
              <div className="text-2xl md:text-4xl font-bold mb-4">
                <span className="text-white">Dil Chhota? Budget Tight?</span>
              </div>
              <div className="text-3xl md:text-5xl font-bold text-pink-500 animate-pulse">
                Rent Pe Le, Swipe All Night! 📱✨
              </div>
            </div>
            
            <p className="text-xl md:text-2xl mb-8 text-purple-200 max-w-3xl mx-auto">
              Experience premium smartphones without the premium price. Perfect for students, professionals, and tech enthusiasts!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/devices"
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold text-lg px-8 py-4 rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center justify-center"
              >
                Browse Phones
                <ArrowRight className="ml-3 w-6 h-6" />
              </Link>
              <Link
                to="/dashboard?tab=add-device"
                className="bg-transparent border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-300 inline-flex items-center justify-center"
              >
                <Plus className="mr-3 w-6 h-6" />
                Rent Your Phone
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Choose Rent Fone?</h2>
            <p className="text-xl text-slate-600">Experience the future of premium phone rentals</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 text-center hover:shadow-xl transition-all duration-300"
                >
                  <div className={`w-20 h-20 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                    <IconComponent className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Phones */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured Phones</h2>
            <p className="text-xl text-slate-600">Most popular rentals among our users</p>
          </div>
          
          {featuredDevices === undefined ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
                  <div className="w-full h-64 bg-slate-200 rounded-xl mb-4 animate-pulse"></div>
                  <div className="h-6 bg-slate-200 rounded mb-2 animate-pulse"></div>
                  <div className="h-4 bg-slate-200 rounded w-2/3 animate-pulse"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredDevices.map((device) => (
                <Link
                  key={device._id}
                  to={`/devices/${device._id}`}
                  className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className="aspect-w-16 aspect-h-12">
                    <img
                      src={device.imageUrls[0] || "/placeholder-device.jpg"}
                      alt={device.name}
                      className="w-full h-64 object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-xl text-slate-900 mb-2">{device.name}</h3>
                    <p className="text-slate-600 mb-4 line-clamp-2">{device.description}</p>
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-3xl font-bold text-pink-500">₹{device.dailyRent}</span>
                        <span className="text-slate-600">/day</span>
                      </div>
                      <span className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Available
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/devices"
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold text-lg px-8 py-4 rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center"
            >
              View All Phones
              <ArrowRight className="ml-3 w-6 h-6" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">What Our Users Say</h2>
            <p className="text-xl text-slate-600">Real experiences from satisfied customers</p>
          </div>
          
          {testimonials === undefined ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 animate-pulse">
                  <div className="h-4 bg-slate-200 rounded mb-4"></div>
                  <div className="h-4 bg-slate-200 rounded mb-4"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div key={testimonial._id} className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < testimonial.rating ? "text-pink-500 fill-current" : "text-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-slate-900 mb-4 italic">"{testimonial.content}"</p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-900">{testimonial.customerName}</span>
                    <span className="text-sm text-slate-600 bg-slate-100 px-2 py-1 rounded-full">{testimonial.deviceCategory}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-40 h-40 bg-pink-500 rounded-full opacity-10 animate-pulse"></div>
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-purple-500 rounded-full opacity-20 animate-pulse" style={{animationDelay: '1.5s'}}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Rent Your Dream Phone?</h2>
          <p className="text-xl mb-8 text-purple-200">
            Join thousands of happy customers who chose Rent Fone for their mobile needs
          </p>
          <Link
            to="/devices"
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold text-xl px-10 py-4 rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center"
          >
            Start Renting Now
            <ArrowRight className="ml-3 w-6 h-6" />
          </Link>
        </div>
      </section>
    </div>
  );
}
