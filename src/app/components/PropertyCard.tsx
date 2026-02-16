import { Property } from "../data/properties";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Bed, Bath, Square, MapPin } from "lucide-react";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-200">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <ImageWithFallback
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3">
          <span className="px-3 py-1 bg-white rounded-full text-sm shadow-md">
            {property.status}
          </span>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm shadow-md">
            ${(property.price / 1000).toFixed(0)}K
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg mb-2 text-gray-900 line-clamp-1">
          {property.title}
        </h3>

        <div className="flex items-center gap-1 text-gray-600 text-sm mb-3">
          <MapPin className="w-4 h-4" />
          <span className="line-clamp-1">
            {property.address}, {property.city}, {property.state}
          </span>
        </div>

        {/* Property Details */}
        <div className="flex items-center gap-4 text-sm text-gray-700">
          <div className="flex items-center gap-1">
            <Bed className="w-4 h-4" />
            <span>{property.bedrooms} bd</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="w-4 h-4" />
            <span>{property.bathrooms} ba</span>
          </div>
          <div className="flex items-center gap-1">
            <Square className="w-4 h-4" />
            <span>{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>

        {/* Risk Indicators */}
        <div className="flex gap-2 mt-3">
          <span
            className={`text-xs px-2 py-1 rounded ${
              property.crimeRate === "Low"
                ? "bg-green-100 text-green-700"
                : property.crimeRate === "Medium"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {property.crimeRate} Crime
          </span>
          <span
            className={`text-xs px-2 py-1 rounded ${
              property.floodRisk === "Low"
                ? "bg-green-100 text-green-700"
                : property.floodRisk === "Moderate"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {property.floodRisk} Flood Risk
          </span>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500">
          Listed {property.daysOnMarket} days ago
        </div>
      </div>
    </div>
  );
}
