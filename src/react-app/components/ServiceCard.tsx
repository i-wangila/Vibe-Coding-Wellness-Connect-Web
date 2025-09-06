import { Clock, Check } from "lucide-react";
import { ServiceType } from "@/shared/types";

interface ServiceCardProps {
  service: ServiceType;
  onBookNow: (service: ServiceType) => void;
}

export default function ServiceCard({ service, onBookNow }: ServiceCardProps) {
  const features = service.features ? service.features.split(',') : [];

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-100 overflow-hidden group">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
            {service.name}
          </h3>
          <div className="text-right">
            <div className="text-2xl font-bold text-emerald-600">
              KSh {service.price.toLocaleString()}
            </div>
            {service.duration_months && (
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <Clock className="h-4 w-4 mr-1" />
                {service.duration_months} months
              </div>
            )}
          </div>
        </div>

        <p className="text-gray-600 mb-4 line-clamp-3">
          {service.description}
        </p>

        {features.length > 0 && (
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-2">Features:</h4>
            <ul className="space-y-2">
              {features.slice(0, 3).map((feature, index) => (
                <li key={index} className="flex items-center text-sm text-gray-600">
                  <Check className="h-4 w-4 text-emerald-500 mr-2 flex-shrink-0" />
                  {feature.trim()}
                </li>
              ))}
              {features.length > 3 && (
                <li className="text-sm text-gray-500">
                  +{features.length - 3} more features
                </li>
              )}
            </ul>
          </div>
        )}

        <button
          onClick={() => onBookNow(service)}
          className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
