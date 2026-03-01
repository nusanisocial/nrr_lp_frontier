import { TrimCard } from './TrimCard';
import { trimSpecifications } from '../data/trimData';

export function TrimSection() {
  return (
    <section id="trims" className="bg-gray-50 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Choose Your Frontier
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Four exceptional trims designed to match your adventure style. From rugged capability to premium comfort.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {trimSpecifications.map((trim) => (
            <TrimCard key={trim.name} trim={trim} />
          ))}
        </div>
      </div>
    </section>
  );
}
