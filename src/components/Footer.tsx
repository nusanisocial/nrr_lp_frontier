export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black px-4 py-12 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-4 text-xl font-bold">Nissan of Roanoke Rapids</h3>
            <p className="mb-2 text-sm text-gray-400">
              407 Premier Blvd
            </p>
            <p className="mb-4 text-sm text-gray-400">
              Roanoke Rapids, NC 27870
            </p>
            <p className="text-sm text-gray-400">
              Phone: <a href="tel:252-677-5679" className="hover:text-white">(252) 677-5679</a>
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xl font-bold">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#trims" className="hover:text-white">View Inventory</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">Schedule Test Drive</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">Contact Us</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">Financing</a>
              </li>
              <li>
                <a href="#" className="hover:text-white">Service Center</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xl font-bold">About the Frontier</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>310 HP V6 Engine</li>
              <li>Up to 7,040 lbs Towing</li>
              <li>Safety Shield 360 Standard</li>
              <li>4 Trim Levels Available</li>
              <li>5-Year Powertrain Warranty</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p className="mb-2">
            &copy; {currentYear} Nissan of Roanoke Rapids. All rights reserved.
          </p>
          <p className="text-xs">
            Prices shown are MSRP and do not include taxes, title, license, or dealer fees. See dealer for details.
          </p>
        </div>
      </div>
    </footer>
  );
}
