import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Shield, AlertTriangle, FileText, Phone, Users, Clock, CreditCard, Ban } from "lucide-react";

export default function Policies() {
  const policies = useQuery(api.policies.getPolicies);

  const rentalRules = [
    {
      icon: Shield,
      title: "Verification Required",
      description: "Valid Aadhar card or student ID verification is mandatory before renting any device. No exceptions."
    },
    {
      icon: AlertTriangle,
      title: "No Refunds Policy",
      description: "All rental payments are non-refundable once the rental period begins. Plan your rental duration carefully."
    },
    {
      icon: FileText,
      title: "Damage Responsibility",
      description: "Any damage to the device must be paid for by the renter at current market repair costs."
    },
    {
      icon: Phone,
      title: "Non-Return Consequences",
      description: "Failure to return device will result in police case filing and parent/guardian notification."
    }
  ];

  const hostelRules = [
    {
      title: "Warden Confiscation",
      description: "If device is confiscated by hostel authorities, rental charges continue until device is returned to us."
    },
    {
      title: "Extended Rental Charges",
      description: "Additional charges apply for each day the device remains with hostel authorities."
    },
    {
      title: "Student Responsibility",
      description: "Students are fully responsible for device safety in hostel premises and must inform wardens about rental."
    },
    {
      title: "Recovery Process",
      description: "We will coordinate with hostel authorities for device recovery, but charges continue during this period."
    }
  ];

  const consequences = [
    {
      icon: CreditCard,
      title: "Payment Withholding",
      description: "Provider payments will be withheld until device is returned or full compensation is made."
    },
    {
      icon: FileText,
      title: "Legal Action",
      description: "Police complaint will be filed for theft/non-return of devices. Legal proceedings will follow."
    },
    {
      icon: Users,
      title: "Parent Notification",
      description: "Parents/guardians will be contacted immediately for students under 21 years or as emergency contacts."
    },
    {
      icon: Ban,
      title: "Permanent Blacklist",
      description: "User will be permanently banned from using Rent Fone services and added to industry blacklist."
    }
  ];

  const verificationRequirements = [
    {
      title: "Government ID",
      description: "Aadhar Card, PAN Card, or Driving License (mandatory for all users)"
    },
    {
      title: "Student ID",
      description: "Valid college/university ID card (for students seeking student discounts)"
    },
    {
      title: "Address Proof",
      description: "Current address verification through utility bills or bank statements"
    },
    {
      title: "Emergency Contact",
      description: "Parent/guardian contact details for users under 25 years"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Rental Policies & Rules</h1>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            Please read and understand our rental policies before using Rent Fone services
          </p>
        </div>
      </section>

      {/* Verification Requirements */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Verification Requirements</h2>
            <p className="text-xl text-slate-600">
              Complete verification is mandatory before renting any device
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {verificationRequirements.map((req, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 text-center hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-2xl font-bold text-white">{index + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{req.title}</h3>
                <p className="text-slate-600">{req.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Rental Rules */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Rental Rules & Requirements</h2>
            <p className="text-xl text-slate-600">
              Essential rules that all users must follow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {rentalRules.map((rule, index) => {
              const IconComponent = rule.icon;
              return (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">{rule.title}</h3>
                      <p className="text-slate-600">{rule.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hostel-Specific Rules */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Hostel Students - Special Rules</h2>
            <p className="text-xl text-slate-600">
              Additional rules for students living in hostels
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {hostelRules.map((rule, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 text-center hover:shadow-xl transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-2xl font-bold text-white">{index + 1}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{rule.title}</h3>
                <p className="text-slate-600">{rule.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consequences */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Consequences of Policy Violation</h2>
            <p className="text-xl text-slate-600">
              What happens when rental rules are not followed
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {consequences.map((consequence, index) => {
              const IconComponent = consequence.icon;
              return (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-slate-200 border-l-4 border-l-red-500 p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-2">{consequence.title}</h3>
                      <p className="text-slate-600">{consequence.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-20 bg-red-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg border-2 border-red-200 p-8">
            <div className="text-center">
              <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Important Notice</h2>
              <div className="text-left space-y-4 text-slate-600">
                <p className="text-lg">
                  <strong>By using Rent Fone services, you agree to:</strong>
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Complete identity verification before renting any device</li>
                  <li>Take full responsibility for the device during rental period</li>
                  <li>Return the device in the same condition as received</li>
                  <li>Pay for any damages or losses as per our assessment</li>
                  <li>Accept that rental payments are non-refundable</li>
                  <li>Understand that legal action may be taken for policy violations</li>
                  <li>Provide accurate emergency contact information</li>
                  <li>Inform hostel authorities about rented devices (for hostel students)</li>
                </ul>
                <p className="text-lg font-semibold text-red-600 mt-6">
                  Violation of these policies may result in permanent ban from Rent Fone services, legal consequences, and industry blacklisting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact for Questions */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Questions About Our Policies?</h2>
          <p className="text-xl text-slate-600 mb-8">
            Contact our support team for clarification on any rental policy
          </p>
          <a
            href="/contact"
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold text-lg px-8 py-4 rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center"
          >
            Contact Support
          </a>
        </div>
      </section>
    </div>
  );
}
