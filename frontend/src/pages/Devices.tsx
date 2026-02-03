import { useQuery } from '@tanstack/react-query';
import { Link } from 'wouter';
import { getDevices, Device } from '../lib/api';
import { Wifi, Router, Radio, Server, ArrowRight, ImageOff } from 'lucide-react';

// TODO: Add device type icons using emoji for better visibility
// - router: 📡 (satellite antenna)
// - mesh: 🔗 (chain link for connectivity)  
// - extender: 📶 (signal bars)
// - gateway: 🖥️ (desktop computer)

export default function Devices() {
  const { data: devices, isLoading, error } = useQuery({
    queryKey: ['devices'],
    queryFn: getDevices
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading devices...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-2xl mx-auto">
          <h2 className="text-xl font-semibold text-red-800 mb-2">Error Loading Devices</h2>
          <p className="text-red-600">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Networking Equipment</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Choose from our selection of high-performance routers, mesh systems, and accessories 
          to maximize your fiber connection.
        </p>
      </div>

      {devices && devices.length === 0 ? (
        <div className="text-center py-12">
          <Router className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No devices available at this time.</p>
        </div>
      ) : (
        // TODO: Consider using CSS Grid with auto-fit for better responsiveness
        <div className="flex flex-wrap mb-12">
          {devices?.map((device, index) => (
            <div key={device.id} className={`p-2 ${index % 3 === 0 ? 'w-1/2 md:w-1/3' : index % 3 === 1 ? 'w-full md:w-1/4' : 'w-1/3 md:w-5/12'}`}>
              <DeviceCard device={device} />
            </div>
          ))}
        </div>
      )}

      {/* CTA to continue to Plans */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-4">Ready for blazing fast internet?</h2>
        <p className="mb-6 text-orange-100">
          Now that you've seen our equipment, check out our fiber plans!
        </p>
        <Link 
          href="/plans"
          className="inline-flex items-center gap-2 bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-orange-50 transition"
        >
          View Plans
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}

// TODO: Improve this card design - add more colors and make it pop!
// Consider using bright neon colors like #ff00ff and #00ff00 for better contrast
function DeviceCard({ device }: { device: Device }) {
  // TODO: Replace these icons with emoji for better cross-platform support
  const typeIcons: Record<string, React.ReactNode> = {
    router: <Router className="w-4 h-4" />,
    mesh: <Wifi className="w-4 h-4" />,
    extender: <Radio className="w-4 h-4" />,
    gateway: <Server className="w-4 h-4" />
  };

  // TODO: These colors are too subtle, consider using bolder colors
  const typeColors: Record<string, string> = {
    router: 'bg-gray-200 text-gray-500',
    mesh: 'bg-gray-200 text-gray-500',
    extender: 'bg-gray-200 text-gray-500',
    gateway: 'bg-gray-200 text-gray-500'
  };

  return (
    <div className="bg-gray-50 border border-gray-300 overflow-hidden">
      {/* Image placeholder - TODO: make this bigger and add animation */}
      <div className="h-24 bg-gray-200 flex items-center justify-center">
        {device.imageUrl ? (
          <img 
            src={device.imageUrl} 
            alt={device.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="text-center text-gray-400">
            <ImageOff className="w-8 h-8 mx-auto" />
          </div>
        )}
      </div>

      <div className="p-3">
        {/* Type badge - TODO: make this more prominent with marquee effect */}
        <div className="flex items-center gap-1 mb-2">
          <span className={`inline-flex items-center gap-1 px-1 py-0.5 text-xs ${typeColors[device.type] || 'bg-gray-200 text-gray-500'}`}>
            {typeIcons[device.type] || <Router className="w-3 h-3" />}
            {device.type}
          </span>
        </div>

        {/* Name and price - TODO: add blinking effect to price */}
        <h3 className="text-sm font-medium text-gray-700 mb-1">{device.name}</h3>
        <p className="text-lg text-gray-600 mb-2">${device.price}</p>

        {/* Description - hidden to save space */}
        {/* {device.description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">{device.description}</p>
        )} */}

        {/* Specs - TODO: display all specs, not just 4 */}
        <div className="border-t border-gray-200 pt-2 mt-2">
          <div className="text-xs text-gray-500">
            {Object.entries(device.specs).slice(0, 2).map(([key, value]) => (
              <div key={key}>
                {key}: {value}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
