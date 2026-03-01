import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { TrimSpecifications } from '../types/vehicle';

interface TrimCardProps {
  trim: TrimSpecifications;
}

export function TrimCard({ trim }: TrimCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-lg transition-all hover:shadow-2xl">
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 p-8">
        <img
          src={trim.imageUrl}
          alt={`2026 Nissan Frontier ${trim.displayName}`}
          className="h-48 w-full object-contain transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4">
          <h3 className="mb-2 text-2xl font-bold text-gray-900">{trim.displayName}</h3>
          <p className="text-3xl font-bold text-red-600">
            ${trim.price.toLocaleString()}
            <span className="text-sm font-normal text-gray-500"> MSRP</span>
          </p>
        </div>

        <div className="mb-4 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-gray-700">Drivetrain:</span>
            <span className="text-gray-600">{trim.drivetrain}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-gray-700">Towing:</span>
            <span className="text-gray-600">{trim.towingCapacity}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-gray-700">MPG Combined:</span>
            <span className="text-gray-600">{trim.fuelEconomy.combined}</span>
          </div>
        </div>

        <div className="mb-4">
          <p className="mb-2 text-sm font-semibold text-gray-700">Key Features:</p>
          <ul className="space-y-1">
            {trim.keyFeatures.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-center text-sm text-gray-600">
                <span className="mr-2 h-1.5 w-1.5 rounded-full bg-red-600" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {isExpanded && (
          <div className="mb-4 space-y-4 border-t pt-4">
            <div>
              <h4 className="mb-2 font-semibold text-gray-800">Performance</h4>
              <div className="space-y-1 text-sm text-gray-600">
                <p>City: {trim.fuelEconomy.city} MPG</p>
                <p>Highway: {trim.fuelEconomy.highway} MPG</p>
                <p>Ground Clearance: {trim.dimensions.groundClearance}</p>
                <p>Bed Length: {trim.dimensions.bedLength}</p>
              </div>
            </div>

            <div>
              <h4 className="mb-2 font-semibold text-gray-800">Infotainment</h4>
              <div className="space-y-1 text-sm text-gray-600">
                <p>{trim.infotainment.screen} Display</p>
                <p>{trim.infotainment.carplay} Apple CarPlay</p>
                <p>{trim.infotainment.speakers} Speakers</p>
                {trim.infotainment.siriusXM && <p>SiriusXM Radio</p>}
              </div>
            </div>

            <div>
              <h4 className="mb-2 font-semibold text-gray-800">Interior</h4>
              <div className="space-y-1 text-sm text-gray-600">
                <p>{trim.interior.seats} Seats</p>
                <p>{trim.interior.driverSeat}</p>
                {trim.interior.heatedSeats && <p>Heated Seats</p>}
                {trim.interior.heatedSteeringWheel && <p>Heated Steering Wheel</p>}
              </div>
            </div>

            <div>
              <h4 className="mb-2 font-semibold text-gray-800">All Features</h4>
              <ul className="space-y-1">
                {trim.keyFeatures.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-600">
                    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-red-600" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mb-4 flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          {isExpanded ? (
            <>
              Show Less <ChevronUp size={16} />
            </>
          ) : (
            <>
              Full Specifications <ChevronDown size={16} />
            </>
          )}
        </button>

        <div className="mt-auto space-y-2">
          <a
            href="#contact"
            className="block w-full rounded-lg bg-red-600 px-6 py-3 text-center font-semibold text-white transition-all hover:bg-red-700"
          >
            Request Info
          </a>
          <a
            href="#contact"
            className="block w-full rounded-lg border-2 border-red-600 px-6 py-3 text-center font-semibold text-red-600 transition-all hover:bg-red-50"
          >
            Schedule Test Drive
          </a>
        </div>
      </div>
    </div>
  );
}
