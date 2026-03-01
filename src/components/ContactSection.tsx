import { Phone, MapPin, Clock } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="bg-black px-4 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-red-500">
              VISIT US
            </p>
            <h2 className="mb-6 text-4xl font-bold md:text-5xl">
              Nissan of Roanoke Rapids
            </h2>
            <p className="mb-12 text-lg text-gray-300">
              Our team is ready to help you find the perfect Frontier. Stop by, call, or browse our full inventory online.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 border-red-600">
                  <MapPin className="h-6 w-6 text-red-500" />
                </div>
                <div>
                  <p className="mb-1 font-semibold">Address</p>
                  <p className="text-gray-300">407 Premier Blvd</p>
                  <p className="text-gray-300">Roanoke Rapids, NC 27870</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 border-red-600">
                  <Phone className="h-6 w-6 text-red-500" />
                </div>
                <div>
                  <p className="mb-1 font-semibold">Phone</p>
                  <a href="tel:252-677-5679" className="text-red-500 hover:text-red-400">
                    (252) 677-5679
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 border-red-600">
                  <Clock className="h-6 w-6 text-red-500" />
                </div>
                <div>
                  <p className="mb-3 font-semibold">Hours</p>
                  <div className="space-y-1 text-sm text-gray-300">
                    <p>Mon - Fri: 9:00 AM - 7:00 PM</p>
                    <p>Saturday: 9:00 AM - 6:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-2xl bg-gray-900 p-8 md:p-12">
            <h3 className="mb-4 text-3xl font-bold">Ready to Drive One?</h3>
            <p className="mb-8 text-lg text-gray-300">
              Browse our current Frontier inventory online or call us to speak with a sales associate today.
            </p>

            <a
              href="tel:252-677-5679"
              className="mb-4 flex items-center justify-between rounded-lg border-2 border-gray-700 bg-transparent px-6 py-4 text-left transition-all hover:border-red-600 hover:bg-red-600"
            >
              <div>
                <Phone className="mb-2 h-6 w-6 text-red-500" />
                <p className="text-xl font-bold">(252) 677-5679</p>
                <p className="text-sm text-gray-400">Call Now</p>
              </div>
            </a>

            <a
              href="https://www.nissanroanokerapids.com/searchnew.aspx?ModelAndTrim=Frontier"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 rounded-lg bg-red-600 px-8 py-4 text-lg font-semibold transition-all hover:bg-red-700"
            >
              View Frontier Inventory
              <ArrowRight className="h-5 w-5" />
            </a>

            <div className="mt-8 flex items-start gap-3 rounded-lg bg-green-900/20 p-4">
              <div className="mt-0.5 h-2 w-2 flex-shrink-0 rounded-full bg-green-500"></div>
              <div>
                <p className="mb-1 font-semibold text-green-400">In Stock Now</p>
                <p className="text-sm text-gray-400">
                  Multiple 2026 Frontier trims available. Ask about current offers and financing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
