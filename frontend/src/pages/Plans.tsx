import { useEffect, useState } from 'react';
import { getPlans, Plan } from '../lib/api';
import { Loader2, AlertCircle, Wifi, Check } from 'lucide-react';

export default function Plans() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getPlans()
      .then(data => {
        setPlans(data);
        setError(null);
      })
      .catch(err => {
        setError(err.message);
        setPlans([]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Choose Your Plan
        </h1>
        <p className="text-gray-600 text-lg">
          All plans include unlimited data, no contracts, and free installation
        </p>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-12 h-12 text-orange-500 animate-spin mb-4" />
          <p className="text-gray-600">Loading plans...</p>
        </div>
      )}

      {error && (
        <div className="max-w-2xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-800 mb-2">Failed to load plans</h3>
                <p className="text-red-700 mb-4">{error}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {!loading && !error && plans.length === 0 && (
        <div className="max-w-2xl mx-auto">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
            <Wifi className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
            <h3 className="font-semibold text-yellow-800 mb-2">No plans available</h3>
            <p className="text-yellow-700">Check back later or contact support.</p>
          </div>
        </div>
      )}

      {!loading && !error && plans.length > 0 && (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {plans.map(plan => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      )}
    </div>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition">
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-6">
        <h3 className="text-2xl font-bold">{plan.name}</h3>
        <p className="text-orange-100 text-sm mt-1">{plan.speedMbps} Mbps</p>
      </div>
      <div className="p-6">
        <div className="mb-6">
          <span className="text-4xl font-bold text-gray-800">${plan.price}</span>
          <span className="text-gray-500">/mo</span>
        </div>
        {plan.description && (
          <p className="text-gray-600 mb-4">{plan.description}</p>
        )}
        <ul className="space-y-2 mb-6">
          {plan.features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
              <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition">
          Select Plan
        </button>
      </div>
    </div>
  );
}
