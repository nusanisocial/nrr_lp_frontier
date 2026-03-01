import { Gauge, Zap, Fuel, Truck } from 'lucide-react';
import { engineSpecs } from '../data/trimData';

export function PerformanceSection() {
  return (
    <section className="bg-white px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Power Meets Efficiency
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Every Frontier is powered by the same legendary V6 engine, delivering impressive performance across all trims.
          </p>
        </div>

        <div className="mb-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="group rounded-2xl bg-gradient-to-br from-red-50 to-red-100 p-8 text-center transition-all hover:shadow-xl">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-red-600 p-4">
                <Zap className="h-8 w-8 text-white" />
              </div>
            </div>
            <h3 className="mb-2 text-4xl font-bold text-gray-900">310 HP</h3>
            <p className="font-medium text-gray-600">Horsepower</p>
            <p className="mt-2 text-sm text-gray-500">@ 6,400 rpm</p>
          </div>

          <div className="group rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 p-8 text-center transition-all hover:shadow-xl">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-gray-800 p-4">
                <Gauge className="h-8 w-8 text-white" />
              </div>
            </div>
            <h3 className="mb-2 text-4xl font-bold text-gray-900">281</h3>
            <p className="font-medium text-gray-600">lb-ft Torque</p>
            <p className="mt-2 text-sm text-gray-500">@ 4,400 rpm</p>
          </div>

          <div className="group rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 p-8 text-center transition-all hover:shadow-xl">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-blue-600 p-4">
                <Fuel className="h-8 w-8 text-white" />
              </div>
            </div>
            <h3 className="mb-2 text-4xl font-bold text-gray-900">24 MPG</h3>
            <p className="font-medium text-gray-600">Highway</p>
            <p className="mt-2 text-sm text-gray-500">RWD models</p>
          </div>

          <div className="group rounded-2xl bg-gradient-to-br from-orange-50 to-orange-100 p-8 text-center transition-all hover:shadow-xl">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-orange-600 p-4">
                <Truck className="h-8 w-8 text-white" />
              </div>
            </div>
            <h3 className="mb-2 text-4xl font-bold text-gray-900">7,040</h3>
            <p className="font-medium text-gray-600">Max Towing</p>
            <p className="mt-2 text-sm text-gray-500">lbs capacity</p>
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-gray-900 to-gray-800 p-8 text-white md:p-12">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-6 text-2xl font-bold">Engine Specifications</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="mt-1 h-2 w-2 rounded-full bg-red-500" />
                  <div>
                    <p className="font-semibold">Engine</p>
                    <p className="text-sm text-gray-300">{engineSpecs.engine}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 h-2 w-2 rounded-full bg-red-500" />
                  <div>
                    <p className="font-semibold">Transmission</p>
                    <p className="text-sm text-gray-300">{engineSpecs.transmission}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 h-2 w-2 rounded-full bg-red-500" />
                  <div>
                    <p className="font-semibold">Fuel Type</p>
                    <p className="text-sm text-gray-300">{engineSpecs.fuelType}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-6 text-2xl font-bold">Advanced Features</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="mt-1 h-2 w-2 rounded-full bg-red-500" />
                  <div>
                    <p className="font-semibold">Active Brake Limited Slip</p>
                    <p className="text-sm text-gray-300">Enhanced traction control on all trims</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 h-2 w-2 rounded-full bg-red-500" />
                  <div>
                    <p className="font-semibold">Terrain Modes</p>
                    <p className="text-sm text-gray-300">PRO-4X: Rock, Sand, Mud, Hill Descent</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 h-2 w-2 rounded-full bg-red-500" />
                  <div>
                    <p className="font-semibold">Independent Suspension</p>
                    <p className="text-sm text-gray-300">Double wishbone front, rigid axle rear</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
