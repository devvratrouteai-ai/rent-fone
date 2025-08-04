import { Users, Award, Shield, Heart } from "lucide-react";

export default function About() {
  const founders = [
    {
      name: "Devvrat Bhuriya",
      role: "Co-Founder & CEO",
      description: "Visionary leader with expertise in technology and business strategy."
    },
    {
      name: "Aarav Bhuriya", 
      role: "Co-Founder & CTO",
      description: "Tech innovator passionate about creating seamless user experiences."
    },
    {
      name: "Dhruv Pilaniya",
      role: "Co-Founder & COO", 
      description: "Operations expert focused on scaling and customer satisfaction."
    }
  ];

  const values = [
    {
      icon: Shield,
      title: "Trust & Security",
      description: "Every device is verified and insured for your peace of mind."
    },
    {
      icon: Heart,
      title: "Customer First",
      description: "Your satisfaction is our top priority in everything we do."
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "Only premium devices that meet our strict quality standards."
    },
    {
      icon: Users,
      title: "Community",
      description: "Building a community of tech enthusiasts and smart renters."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">About Rent Fone</h1>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            Revolutionizing how people access premium technology through smart, affordable rentals
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Mission</h2>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              At Rent Fone, we believe everyone deserves access to the latest technology without breaking the bank. 
              We're making premium smartphones accessible to students, professionals, and tech enthusiasts through 
              our innovative rental platform that prioritizes quality, affordability, and convenience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 text-center hover:shadow-xl transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{value.title}</h3>
                  <p className="text-slate-600 text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Meet Our Founders</h2>
            <p className="text-xl text-slate-600">
              The visionary team behind Rent Fone's success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {founders.map((founder, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 text-center hover:shadow-xl transition-all duration-300">
                <div className="w-32 h-32 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg">
                  <span className="text-4xl font-bold text-white">
                    {founder.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{founder.name}</h3>
                <p className="text-pink-500 font-semibold mb-4">{founder.role}</p>
                <p className="text-slate-600">{founder.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-slate-600">
                <p>
                  Rent Fone was born from a simple observation: technology moves fast, but not everyone 
                  can keep up with the latest devices due to high costs. Our founders, all tech enthusiasts 
                  themselves, experienced this challenge firsthand during their college years.
                </p>
                <p>
                  What started as a solution for students has evolved into a comprehensive platform serving 
                  professionals, content creators, and anyone who wants to experience premium technology 
                  without the premium commitment.
                </p>
                <p>
                  Today, we're proud to be building India's leading phone rental platform, helping people access 
                  technology smartly and affordably.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
              <div className="text-center">
                <div className="text-6xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-4">RF</div>
                <p className="text-slate-900 font-semibold mb-6">Rent Fone</p>
                
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-pink-500">Premium</div>
                    <p className="text-slate-600 text-sm">Quality Devices</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-pink-500">Secure</div>
                    <p className="text-slate-600 text-sm">Verified Users</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-pink-500">Fast</div>
                    <p className="text-slate-600 text-sm">Quick Delivery</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-pink-500">24/7</div>
                    <p className="text-slate-600 text-sm">Support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Join the Rent Fone Family</h2>
          <p className="text-xl mb-8 text-purple-200">
            Experience the future of technology access today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/devices"
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold text-lg px-8 py-4 rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Start Renting
            </a>
            <a
              href="/contact"
              className="bg-transparent border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-300"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
