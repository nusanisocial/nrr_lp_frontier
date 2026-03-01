import { ChevronDown } from 'lucide-react';

export function Hero() {
  const scrollToTrims = () => {
    document.getElementById('trims')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/nissan-frontier-pickup-heisman-house-road-trip.webp)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-white">
        <div className="max-w-5xl text-center">
          <p className="mb-2 text-lg font-medium tracking-wide opacity-90 md:text-xl">
            Nissan of Roanoke Rapids
          </p>

          <h1 className="mb-4 text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl">
            2026 Nissan Frontier
          </h1>

          <p className="mb-8 text-2xl font-medium tracking-wide md:text-3xl lg:text-4xl">
            Built for Adventure
          </p>

          <p className="mb-12 max-w-2xl mx-auto text-lg opacity-90 md:text-xl">
            Experience uncompromising capability with 310 horsepower, up to 7,040 lbs towing capacity, and advanced off-road technology.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a
              href="https://www.nissanroanokerapids.com/searchnew.aspx?ModelAndTrim=Frontier"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-red-600 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-red-700 hover:scale-105"
            >
              View Inventory
            </a>
            <a
              href="https://www.nissanroanokerapids.com/testdrive.aspx"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border-2 border-white bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              Schedule Test Drive
            </a>
          </div>
        </div>

        <button
          onClick={scrollToTrims}
          className="absolute bottom-8 animate-bounce"
          aria-label="Scroll to content"
        >
          <ChevronDown size={48} className="text-white opacity-80" />
        </button>
      </div>
    </section>
  );
}
