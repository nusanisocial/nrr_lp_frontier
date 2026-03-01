import { Award, Shield, Wrench, Phone } from 'lucide-react';
import { warrantyInfo } from '../data/trimData';

export function WarrantySection() {
  return (
    <section className="bg-white px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Backed by Nissan Warranty
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Drive with confidence knowing your Frontier is protected by comprehensive warranty coverage and roadside assistance.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="group rounded-2xl bg-gradient-to-br from-red-50 to-red-100 p-8 text-center transition-all hover:shadow-xl">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-red-600 p-4">
                <Award className="h-8 w-8 text-white" />
              </div>
            </div>
            <h3 className="mb-2 text-xl font-bold text-gray-900">Basic Coverage</h3>
            <p className="mb-3 text-3xl font-bold text-red-600">{warrantyInfo.basic.split('/')[0]}</p>
            <p className="text-sm font-medium text-gray-600">{warrantyInfo.basic.split('/')[1]}</p>
            <p className="mt-4 text-sm text-gray-600">Comprehensive bumper-to-bumper protection</p>
          </div>

          <div className="group rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 p-8 text-center transition-all hover:shadow-xl">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-blue-600 p-4">
                <Wrench className="h-8 w-8 text-white" />
              </div>
            </div>
            <h3 className="mb-2 text-xl font-bold text-gray-900">Powertrain</h3>
            <p className="mb-3 text-3xl font-bold text-blue-600">{warrantyInfo.powertrain.split('/')[0]}</p>
            <p className="text-sm font-medium text-gray-600">{warrantyInfo.powertrain.split('/')[1]}</p>
            <p className="mt-4 text-sm text-gray-600">Engine, transmission, and drivetrain coverage</p>
          </div>

          <div className="group rounded-2xl bg-gradient-to-br from-green-50 to-green-100 p-8 text-center transition-all hover:shadow-xl">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-green-600 p-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
            </div>
            <h3 className="mb-2 text-xl font-bold text-gray-900">Corrosion</h3>
            <p className="mb-3 text-3xl font-bold text-green-600">{warrantyInfo.corrosion.split('/')[0]}</p>
            <p className="text-sm font-medium text-gray-600">{warrantyInfo.corrosion.split('/')[1]}</p>
            <p className="mt-4 text-sm text-gray-600">Protection against rust perforation</p>
          </div>

          <div className="group rounded-2xl bg-gradient-to-br from-orange-50 to-orange-100 p-8 text-center transition-all hover:shadow-xl">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-orange-600 p-4">
                <Phone className="h-8 w-8 text-white" />
              </div>
            </div>
            <h3 className="mb-2 text-xl font-bold text-gray-900">Roadside</h3>
            <p className="mb-3 text-3xl font-bold text-orange-600">{warrantyInfo.roadside.split('/')[0]}</p>
            <p className="text-sm font-medium text-gray-600">{warrantyInfo.roadside.split('/')[1]}</p>
            <p className="mt-4 text-sm text-gray-600">24/7 emergency assistance</p>
          </div>
        </div>

        <div className="mt-12 rounded-2xl bg-gradient-to-r from-gray-900 to-gray-800 p-8 text-white md:p-12">
          <h3 className="mb-8 text-center text-2xl font-bold">What's Included in Your Coverage</h3>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h4 className="mb-4 text-xl font-semibold">Basic Warranty Covers:</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                  <p className="text-sm">All factory-installed components and systems</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                  <p className="text-sm">Electrical systems and audio equipment</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                  <p className="text-sm">Air conditioning and climate control</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                  <p className="text-sm">Safety features and restraint systems</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                  <p className="text-sm">Infotainment and navigation systems</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-xl font-semibold">Roadside Assistance Includes:</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                  <p className="text-sm">24/7 emergency towing service</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                  <p className="text-sm">Jump-start and battery assistance</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                  <p className="text-sm">Flat tire change service</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                  <p className="text-sm">Lockout assistance</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                  <p className="text-sm">Fuel delivery service</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl border-2 border-white/20 bg-white/10 p-6 text-center backdrop-blur-sm">
            <p className="text-lg font-semibold">
              All warranty coverage applies to every 2026 Nissan Frontier at no additional cost
            </p>
            <p className="mt-2 text-sm opacity-90">
              Terms and conditions apply. See your dealer for complete warranty details.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
