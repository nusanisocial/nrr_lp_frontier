import { Armchair, Thermometer, Navigation as NavIcon, Sun } from 'lucide-react';

export function InteriorSection() {
  return (
    <section className="bg-gray-50 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Comfort Meets Capability
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Premium interior features designed for both work and adventure. Experience comfort that matches the Frontier's rugged performance.
          </p>
        </div>

        <div className="mb-12 grid gap-8 md:grid-cols-2">
          <div className="group rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
              <Armchair className="h-7 w-7 text-red-600" />
            </div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">Premium Seating</h3>
            <p className="mb-6 text-gray-600">
              From durable cloth to PRO-embroidered seats, every Frontier offers comfortable seating for five with 60/40 split-fold rear seats.
            </p>
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-sm font-semibold text-gray-700">S 4x2</span>
                <span className="text-sm text-gray-600">Cloth, 6-way manual</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-sm font-semibold text-gray-700">SV 4x2</span>
                <span className="text-sm text-gray-600">Premium cloth, 8-way power</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-sm font-semibold text-gray-700">PRO-X 4x2</span>
                <span className="text-sm text-gray-600">PRO-X embroidered, power</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-700">PRO-4X 4x4</span>
                <span className="text-sm text-gray-600">PRO-4X embroidered, power</span>
              </div>
            </div>
          </div>

          <div className="group rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100">
              <Thermometer className="h-7 w-7 text-orange-600" />
            </div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">Heated Comfort</h3>
            <p className="mb-6 text-gray-600">
              Stay warm in cold weather with available heated front seats and heated steering wheel. Standard on PRO-X and PRO-4X trims.
            </p>
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-sm font-semibold text-gray-700">S 4x2</span>
                <span className="text-sm text-gray-600">Not available</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-sm font-semibold text-gray-700">SV 4x2</span>
                <span className="text-sm text-gray-600">Optional (All-Weather Pkg)</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-sm font-semibold text-gray-700">PRO-X 4x2</span>
                <span className="text-sm text-gray-600">Standard</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-700">PRO-4X 4x4</span>
                <span className="text-sm text-gray-600">Standard</span>
              </div>
            </div>
          </div>

          <div className="group rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
              <NavIcon className="h-7 w-7 text-blue-600" />
            </div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">Power Adjustments</h3>
            <p className="mb-6 text-gray-600">
              Enhanced driver comfort with 8-way power driver seat and power lumbar support on SV and higher trims. Find your perfect driving position.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-red-600" />
                <p className="text-sm text-gray-700">8-way power driver seat (SV, PRO-X, PRO-4X)</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-red-600" />
                <p className="text-sm text-gray-700">Power 2-way lumbar support (SV, PRO-X, PRO-4X)</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-red-600" />
                <p className="text-sm text-gray-700">60/40 split-fold rear seats (all trims)</p>
              </div>
            </div>
          </div>

          <div className="group rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-yellow-100">
              <Sun className="h-7 w-7 text-yellow-600" />
            </div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">Glass Moonroof</h3>
            <p className="mb-6 text-gray-600">
              Available power glass moonroof with PRO Premium Package brings natural light and fresh air to your cabin. Optional on PRO-X and PRO-4X.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-red-600" />
                <p className="text-sm text-gray-700">One-touch open/close operation</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-red-600" />
                <p className="text-sm text-gray-700">Tilt and slide functionality</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-red-600" />
                <p className="text-sm text-gray-700">Available with PRO Premium Package</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-gray-900 to-gray-800 p-8 text-white md:p-12">
          <div className="mb-8 text-center">
            <h3 className="mb-3 text-2xl font-bold">Interior Space & Storage</h3>
            <p className="text-lg opacity-90">Generous room for passengers and gear</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mb-3 text-5xl font-bold text-red-500">42.3"</div>
              <p className="text-lg font-semibold">Front Leg Room</p>
              <p className="text-sm opacity-75">Generous space for driver and passenger</p>
            </div>

            <div className="text-center">
              <div className="mb-3 text-5xl font-bold text-red-500">33.2"</div>
              <p className="text-lg font-semibold">Rear Leg Room</p>
              <p className="text-sm opacity-75">Comfortable seating for three adults</p>
            </div>

            <div className="text-center">
              <div className="mb-3 text-5xl font-bold text-red-500">5</div>
              <p className="text-lg font-semibold">Seating Capacity</p>
              <p className="text-sm opacity-75">Crew Cab configuration</p>
            </div>
          </div>

          <div className="mt-8 rounded-xl bg-white/10 p-6 backdrop-blur-sm">
            <h4 className="mb-4 text-center text-lg font-semibold">Additional Storage Features</h4>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-red-500" />
                <span className="text-sm">Rear under-seat storage compartments</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-red-500" />
                <span className="text-sm">Center console with cupholders</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-red-500" />
                <span className="text-sm">Door panel storage pockets</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-red-500" />
                <span className="text-sm">Overhead sunglass storage</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
