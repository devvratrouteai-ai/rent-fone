import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { Toaster } from "sonner";
import { Authenticated, Unauthenticated } from "convex/react";

// Components
import Navbar from "./components/Navbar";
import RoleSelection from "./components/RoleSelection";
import ChatBot from "./components/ChatBot";
import { SignInForm } from "./SignInForm";

// Pages
import Home from "./pages/Home";
import Devices from "./pages/Devices";
import DeviceDetail from "./pages/DeviceDetail";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Contact from "./pages/Contact";

function AuthenticatedApp() {
  const userProfile = useQuery(api.users.getCurrentUserProfile);

  if (userProfile === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-silk">
        <div className="text-center">
          <div className="spinner w-16 h-16 mx-auto mb-4"></div>
          <p className="text-jetGray font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (!userProfile?.profile) {
    return <RoleSelection />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-silk">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/devices" element={<Devices />} />
          <Route path="/devices/:id" element={<DeviceDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ChatBot />
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}

export default function App() {
  return (
    <>
      <Authenticated>
        <AuthenticatedApp />
      </Authenticated>
      <Unauthenticated>
        <div className="min-h-screen bg-gradient-to-br from-jetGray via-champagne to-coral flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-champagne to-coral rounded-2xl flex items-center justify-center mx-auto mb-6 pulse-glow">
                <span className="text-3xl font-bold text-jetGray">RF</span>
              </div>
              <h1 className="text-4xl font-bold text-jetGray mb-2">Rent Fone</h1>
              <p className="text-jetGray/80">Premium Phone Rentals</p>
            </div>
            <SignInForm />
          </div>
        </div>
      </Unauthenticated>
    </>
  );
}
