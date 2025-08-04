import { action } from "./_generated/server";
import { v } from "convex/values";

export const chatWithAI = action({
  args: {
    message: v.string(),
  },
  handler: async (ctx, args) => {
    // Simple rule-based responses for now
    const message = args.message.toLowerCase();
    
    if (message.includes("hello") || message.includes("hi") || message.includes("hey")) {
      return "Hello! Welcome to Rent Fone! I'm here to help you with phone rentals. What would you like to know?";
    }
    
    if (message.includes("price") || message.includes("cost") || message.includes("rent")) {
      return "Our rental prices start from ₹99/day for basic phones and go up to ₹499/day for premium flagship devices. We also offer weekly and monthly packages with better rates!";
    }
    
    if (message.includes("delivery") || message.includes("shipping")) {
      return "We offer same-day delivery in most major cities! Our delivery partners will bring the phone to your doorstep within 2-4 hours of confirmation.";
    }
    
    if (message.includes("insurance") || message.includes("damage") || message.includes("protection")) {
      return "All our devices come with comprehensive insurance coverage. Accidental damage, theft, and technical issues are covered. You just pay a small security deposit!";
    }
    
    if (message.includes("return") || message.includes("pickup")) {
      return "Returning is super easy! Just schedule a pickup through our app or website, and our team will collect the device from your location. No hassle!";
    }
    
    if (message.includes("available") || message.includes("stock") || message.includes("phones")) {
      return "We have a wide range of phones available including iPhone 15 Pro, Samsung Galaxy S24, OnePlus 12, Google Pixel 8, and many more! Check our devices page for real-time availability.";
    }
    
    if (message.includes("student") || message.includes("college") || message.includes("discount")) {
      return "Yes! We offer special student discounts up to 20% off. Just upload your college ID during checkout to avail the discount. Perfect for students who need phones for projects or internships!";
    }
    
    if (message.includes("support") || message.includes("help") || message.includes("contact")) {
      return "Our support team is available 24/7! You can reach us through the contact page, call our helpline, or chat with us right here. We're always happy to help!";
    }
    
    if (message.includes("how") && message.includes("work")) {
      return "It's simple! 1) Browse and select your phone 2) Choose rental duration 3) Upload documents 4) Get instant approval 5) Receive your phone within hours 6) Enjoy and return when done!";
    }
    
    if (message.includes("documents") || message.includes("id") || message.includes("verification")) {
      return "You'll need a valid government ID (Aadhar/PAN/Driving License) and a college ID if you're a student. We also require a security deposit which is fully refundable!";
    }
    
    // Default response
    return "That's a great question! I'd recommend checking our website for detailed information, or you can contact our support team for personalized assistance. Is there anything specific about phone rentals I can help you with?";
  },
});
