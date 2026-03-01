import { Smartphone, Wifi, Radio, Usb, Navigation, Monitor } from 'lucide-react';

export function TechnologySection() {
  return (
    <section className="bg-gray-50 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Stay Connected
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Advanced technology keeps you connected, entertained, and informed on every journey.
          </p>
        </div>

        <div className="mb-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="group rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
              <Monitor className="h-7 w-7 text-red-600" />
            </div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">Large Touchscreens</h3>
            <p className="mb-4 text-gray-600">
              8" standard on S trim, upgraded 12.3" touchscreen on SV, PRO-X, and PRO-4X models for enhanced visibility and control.
            </p>
            <div className="text-sm text-gray-500">
              <span className="font-semibold">Available on:</span> All trims
            </div>
          </div>

          <div className="group rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
              <Smartphone className="h-7 w-7 text-blue-600" />
            </div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">Wireless Connectivity</h3>
            <p className="mb-4 text-gray-600">
              Wireless Apple CarPlay and Android Auto on SV and higher trims. Stay connected without the cables.
            </p>
            <div className="text-sm text-gray-500">
              <span className="font-semibold">Available on:</span> SV, PRO-X, PRO-4X
            </div>
          </div>

          <div className="group rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
              <Wifi className="h-7 w-7 text-green-600" />
            </div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">Wi-Fi Hotspot</h3>
            <p className="mb-4 text-gray-600">
              Built-in Wi-Fi hotspot keeps you and your passengers connected on the go. Standard on all trims.
            </p>
            <div className="text-sm text-gray-500">
              <span className="font-semibold">Available on:</span> All trims
            </div>
          </div>

          <div className="group rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-purple-100">
              <Radio className="h-7 w-7 text-purple-600" />
            </div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">SiriusXM Radio</h3>
            <p className="mb-4 text-gray-600">
              Premium audio entertainment with SiriusXM satellite radio. Enjoy unlimited channels and content.
            </p>
            <div className="text-sm text-gray-500">
              <span className="font-semibold">Available on:</span> SV, PRO-X, PRO-4X
            </div>
          </div>

          <div className="group rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100">
              <Usb className="h-7 w-7 text-orange-600" />
            </div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">Multiple USB Ports</h3>
            <p className="mb-4 text-gray-600">
              2 USB ports on S trim, 4 USB ports on higher trims. Keep all devices charged and ready.
            </p>
            <div className="text-sm text-gray-500">
              <span className="font-semibold">Up to:</span> 4 USB ports
            </div>
          </div>

          <div className="group rounded-2xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-100">
              <Navigation className="h-7 w-7 text-cyan-600" />
            </div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">Built-in Navigation</h3>
            <p className="mb-4 text-gray-600">
              Available navigation system with PRO Premium Package. Never lose your way on any adventure.
            </p>
            <div className="text-sm text-gray-500">
              <span className="font-semibold">Available on:</span> PRO-X, PRO-4X (optional)
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-red-600 to-red-700 p-8 text-white md:p-12">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="mb-4 text-3xl font-bold">NissanConnect Services</h3>
              <p className="mb-6 text-lg opacity-90">
                Stay in control with remote access, vehicle diagnostics, emergency assistance, and more. Standard on all Frontier models.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-white" />
                  <span>Remote Engine Start (select trims)</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-white" />
                  <span>Vehicle Health Reports</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-white" />
                  <span>Emergency SOS with Automatic Collision Notification</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-white" />
                  <span>Roadside Assistance</span>
                </li>
              </ul>
            </div>

            <div className="flex justify-center">
              <div className="rounded-2xl bg-white/10 p-8 backdrop-blur-sm">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                      <Smartphone className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold">Mobile App</p>
                      <p className="text-sm opacity-90">iOS & Android</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                      <Monitor className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold">In-Vehicle</p>
                      <p className="text-sm opacity-90">Touchscreen Access</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
                      <Wifi className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold">Cloud Connected</p>
                      <p className="text-sm opacity-90">Always Up-to-Date</p>
                    </div>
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
