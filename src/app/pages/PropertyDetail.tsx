import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { properties } from "../data/properties";
import { mockUserProfile, calculateBuyerRisk } from "../data/userProfile";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Bed, Bath, Square, MapPin, Calendar, DollarSign, TrendingUp,
  AlertTriangle, Home, CheckCircle, User, Menu, X,
} from "lucide-react";
import { MortgageCalculator } from "../components/MortgageCalculator";
import { Button } from "../components/ui/button";
import dwlloLogo from "../assets/dwllo-logo.png";

export function PropertyDetail() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const { id } = useParams();
  const property = properties.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl text-gray-900 mb-4">Property Not Found</h1>
        <Link to="/">
          <Button>Back to Properties</Button>
        </Link>
      </div>
    );
  }

  // Calculate buyer-specific risk for this property
  const buyerRisk = calculateBuyerRisk(mockUserProfile, property.price);

  return (
    <>
      <style>{`
        .dw-toolbar { position: fixed; top: 0; left: 0; right: 0; z-index: 100; height: 60px; display: flex; align-items: center; justify-content: space-between; padding: 0 0.6rem; background: rgba(30,60,100,0.55); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255,255,255,0.2); box-shadow: 0 2px 24px rgba(10,30,70,0.25); }
        .dw-toolbar-logo { height: 105px; filter: brightness(0) invert(1); opacity: 1; cursor: pointer; object-fit: contain; margin-top: 8px; }
        .dw-menu-btn { background: rgba(255,255,255,0.18); border: 1px solid rgba(255,255,255,0.35); border-radius: 10px; color: white; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; cursor: pointer; backdrop-filter: blur(8px); transition: background 0.2s; }
        .dw-menu-btn:hover { background: rgba(255,255,255,0.28); }
        .dw-drawer { position: fixed; top: 0; right: 0; bottom: 0; width: 260px; background: rgba(10,22,35,0.92); backdrop-filter: blur(24px); z-index: 200; padding: 2rem 1.5rem; display: flex; flex-direction: column; gap: 1.5rem; transform: translateX(100%); transition: transform 0.32s cubic-bezier(0.22,1,0.36,1); }
        .dw-drawer.open { transform: translateX(0); }
        .dw-drawer a { color: rgba(255,255,255,0.75); text-decoration: none; font-size: 0.95rem; font-weight: 300; letter-spacing: 0.05em; transition: color 0.15s; }
        .dw-drawer a:hover { color: white; }
        .dw-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.3); z-index: 150; opacity: 0; pointer-events: none; transition: opacity 0.25s; }
        .dw-overlay.open { opacity: 1; pointer-events: all; }
      `}</style>

      <div className={`dw-overlay${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(false)} />
      <div className={`dw-drawer${menuOpen ? " open" : ""}`}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
          <img src={dwlloLogo} alt="dwllo" className="dw-toolbar-logo" />
          <button onClick={() => setMenuOpen(false)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.6)", cursor: "pointer" }}><X size={20} /></button>
        </div>
        <a href="/risk-analysis">Risk Analysis</a>
        <a href="/roundup">RoundUp Buddy</a>
        <a href="/savings">Savings Tracker</a>
        <a href="/property-evaluation">Property Value</a>
        <a href="/login">Log In</a>
      </div>
      <nav className="dw-toolbar">
        <img src={dwlloLogo} alt="dwllo" className="dw-toolbar-logo" onClick={() => navigate("/")} />
        <button className="dw-menu-btn" onClick={() => setMenuOpen(true)}><Menu size={18} /></button>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" style={{ paddingTop: "80px" }}>
      {/* Breadcrumb */}
      <div className="mb-6">
        <Link to="/" className="text-blue-600 hover:underline">
          ← Back to Properties
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Property Details */}
        <div className="lg:col-span-2">
          {/* Main Image */}
          <div className="rounded-xl overflow-hidden mb-6">
            <ImageWithFallback
              src={property.images[0]}
              alt={property.title}
              className="w-full h-96 object-cover"
            />
          </div>

          {/* Price and Title */}
          <div className="mb-6">
            <div className="flex items-start justify-between mb-2">
              <h1 className="text-3xl text-gray-900">{property.title}</h1>
              <span className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm">
                {property.status}
              </span>
            </div>
            <p className="text-3xl text-blue-600 mb-3">
              ${property.price.toLocaleString()}
            </p>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-5 h-5" />
              <span>
                {property.address}, {property.city}, {property.state}{" "}
                {property.zipCode}
              </span>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-1">
                <Bed className="w-5 h-5 text-gray-400" />
                <span className="text-gray-600 text-sm">Bedrooms</span>
              </div>
              <p className="text-2xl text-gray-900">{property.bedrooms}</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-1">
                <Bath className="w-5 h-5 text-gray-400" />
                <span className="text-gray-600 text-sm">Bathrooms</span>
              </div>
              <p className="text-2xl text-gray-900">{property.bathrooms}</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-1">
                <Square className="w-5 h-5 text-gray-400" />
                <span className="text-gray-600 text-sm">Square Feet</span>
              </div>
              <p className="text-2xl text-gray-900">
                {property.sqft.toLocaleString()}
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-1">
                <Home className="w-5 h-5 text-gray-400" />
                <span className="text-gray-600 text-sm">Year Built</span>
              </div>
              <p className="text-2xl text-gray-900">{property.yearBuilt}</p>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
            <h2 className="text-xl mb-4 text-gray-900">About This Property</h2>
            <p className="text-gray-600 leading-relaxed">{property.description}</p>
          </div>

          {/* Features */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
            <h2 className="text-xl mb-4 text-gray-900">Features & Amenities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {property.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Property Details */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-xl mb-4 text-gray-900">Property Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600">Property Type</span>
                <span className="text-gray-900">{property.propertyType}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600">Lot Size</span>
                <span className="text-gray-900">
                  {property.lotSize > 0
                    ? `${property.lotSize} acres`
                    : "N/A"}
                </span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600">Year Built</span>
                <span className="text-gray-900">{property.yearBuilt}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600">Days on Market</span>
                <span className="text-gray-900">{property.daysOnMarket}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600">HOA Fees</span>
                <span className="text-gray-900">
                  {property.hoaFees
                    ? `$${property.hoaFees}/month`
                    : "None"}
                </span>
              </div>
              <div className="flex justify-between py-3 border-b border-gray-100">
                <span className="text-gray-600">Property Tax</span>
                <span className="text-gray-900">
                  ${property.propertyTax.toLocaleString()}/year
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Risk & Calculator */}
        <div className="lg:col-span-1">
          {/* Risk Overview */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6">
            <h2 className="text-xl mb-4 text-gray-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Risk Overview
            </h2>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600 text-sm">Crime Rate</span>
                  <span
                    className={`text-sm px-2 py-1 rounded ${
                      property.crimeRate === "Low"
                        ? "bg-green-100 text-green-700"
                        : property.crimeRate === "Medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {property.crimeRate}
                  </span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600 text-sm">Flood Risk</span>
                  <span
                    className={`text-sm px-2 py-1 rounded ${
                      property.floodRisk === "Low"
                        ? "bg-green-100 text-green-700"
                        : property.floodRisk === "Moderate"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {property.floodRisk}
                  </span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600 text-sm">Market Trend</span>
                  <span
                    className={`text-sm px-2 py-1 rounded ${
                      property.marketTrend === "Rising"
                        ? "bg-green-100 text-green-700"
                        : property.marketTrend === "Stable"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {property.marketTrend}
                  </span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600 text-sm">School Rating</span>
                  <span className="text-gray-900">
                    {property.schoolRating}/10
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${property.schoolRating * 10}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600 text-sm">Buyer Risk</span>
                  <span
                    className={`text-sm px-2 py-1 rounded ${
                      buyerRisk.overallScore >= 80
                        ? "bg-green-100 text-green-700"
                        : buyerRisk.overallScore >= 60
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {buyerRisk.overallScore >= 80 ? "Low" : buyerRisk.overallScore >= 60 ? "Medium" : "High"}
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  Your financial fit: {buyerRisk.overallScore}/100
                </p>
              </div>
            </div>

            <Link to="/risk-analysis">
              <Button className="w-full mt-4" variant="outline">
                View Detailed Risk Analysis
              </Button>
            </Link>
          </div>

          {/* Mortgage Calculator */}
          <MortgageCalculator property={property} />
        </div>
      </div>
    </div>
    </>
  );
}