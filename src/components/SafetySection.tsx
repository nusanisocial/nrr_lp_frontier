import { Shield, ShieldAlert, UserCheck, Eye, Route, Gauge, Car, Lightbulb, Coffee, Camera, Phone } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'shield-alert': ShieldAlert,
  'user-check': UserCheck,
  'eye': Eye,
  'route': Route,
  'gauge': Gauge,
  'car': Car,
  'lightbulb': Lightbulb,
  'coffee': Coffee,
  'camera': Camera,
  'phone': Phone,
};

interface SafetyFeature {
  name: string;
  icon: string;
}

const safetyFeatures: SafetyFeature[] = [
  { name: 'Automatic Emergency Braking', icon: 'shield-alert' },
  { name: 'Pedestrian Detection', icon: 'user-check' },
  { name: 'Blind Spot Warning', icon: 'eye' },
  { name: 'Lane Departure Warning', icon: 'route' },
  { name: 'Intelligent Cruise Control', icon: 'gauge' },
  { name: 'Rear Automatic Braking', icon: 'car' },
  { name: 'High Beam Assist', icon: 'lightbulb' },
  { name: 'Driver Alertness Monitor', icon: 'coffee' },
  { name: '360° Camera (available)', icon: 'camera' },
  { name: 'Emergency SOS', icon: 'phone' },
];

export function SafetySection() {
  return (
    <section className="bg-white px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-red-600 p-6">
              <Shield className="h-16 w-16 text-white" />
            </div>
          </div>
          <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Safety Shield 360
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Advanced safety features come standard on every 2026 Frontier. Drive with confidence knowing you're protected by Nissan's comprehensive suite of intelligent safety technologies.
          </p>
        </div>

        <div className="mb-16 rounded-2xl bg-gradient-to-br from-red-50 to-orange-50 p-8 md:p-12">
          <div className="mb-8 text-center">
            <h3 className="mb-2 text-2xl font-bold text-gray-900">
              Standard on All Trims
            </h3>
            <p className="text-gray-600">
              Every safety feature listed below comes included at no extra cost
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {safetyFeatures.map((feature) => {
              const IconComponent = iconMap[feature.icon];
              return (
                <div
                  key={feature.name}
                  className="group flex flex-col items-center rounded-xl bg-white p-6 text-center shadow-md transition-all hover:shadow-xl"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 transition-colors group-hover:bg-red-600">
                    <IconComponent className="h-8 w-8 text-red-600 transition-colors group-hover:text-white" />
                  </div>
                  <p className="text-sm font-semibold text-gray-800">{feature.name}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl bg-gray-900 p-8 text-white">
            <h3 className="mb-6 text-2xl font-bold">Proactive Protection</h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                <div>
                  <p className="mb-1 font-semibold">Automatic Emergency Braking</p>
                  <p className="text-sm text-gray-300">
                    Detects potential frontal collisions and automatically applies brakes if needed
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                <div>
                  <p className="mb-1 font-semibold">Pedestrian Detection</p>
                  <p className="text-sm text-gray-300">
                    Identifies pedestrians in your path and warns you of potential impact
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                <div>
                  <p className="mb-1 font-semibold">Rear Automatic Braking</p>
                  <p className="text-sm text-gray-300">
                    Helps prevent collisions when backing up by detecting obstacles
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-gray-900 p-8 text-white">
            <h3 className="mb-6 text-2xl font-bold">Enhanced Awareness</h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                <div>
                  <p className="mb-1 font-semibold">Blind Spot Warning</p>
                  <p className="text-sm text-gray-300">
                    Alerts you when vehicles are detected in your blind spot zones
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                <div>
                  <p className="mb-1 font-semibold">Lane Departure Warning</p>
                  <p className="text-sm text-gray-300">
                    Warns you if you begin to drift out of your lane unintentionally
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-red-500" />
                <div>
                  <p className="mb-1 font-semibold">Driver Alertness Monitor</p>
                  <p className="text-sm text-gray-300">
                    Detects signs of drowsy driving and suggests taking a break
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border-2 border-red-600 bg-red-50 p-8 text-center">
          <h3 className="mb-3 text-xl font-bold text-gray-900">
            Additional Safety Features
          </h3>
          <div className="mx-auto max-w-3xl">
            <p className="mb-4 text-gray-700">
              Beyond Safety Shield 360, the Frontier includes traction control, vehicle dynamic control, dual-stage airbags, side airbags, curtain airbags for both rows, and more.
            </p>
            <p className="font-semibold text-red-700">
              Your safety is our top priority, standard on every trim level.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
