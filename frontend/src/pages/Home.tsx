import { Link } from 'wouter';
import { Zap, Wifi, Shield, Clock } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 text-white">
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-bold mb-6">
              Lightning Fast Fiber Internet
            </h1>
            <p className="text-xl text-orange-100 mb-8">
              Experience speeds up to 5 Gbps with TFiber-X. Stream, game, and work without limits.
            </p>
            <Link 
              href="/devices"
              className="inline-block bg-white text-orange-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-50 transition shadow-lg"
            >
              Browse Devices
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Why Choose TFiber-X?
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          <FeatureCard 
            icon={<Zap className="w-8 h-8" />}
            title="Blazing Fast"
            description="Up to 5 Gbps symmetric speeds for uploads and downloads"
          />
          <FeatureCard 
            icon={<Wifi className="w-8 h-8" />}
            title="WiFi Included"
            description="Free WiFi 6 router with every plan"
          />
          <FeatureCard 
            icon={<Shield className="w-8 h-8" />}
            title="Reliable"
            description="99.9% uptime guarantee with fiber infrastructure"
          />
          <FeatureCard 
            icon={<Clock className="w-8 h-8" />}
            title="No Contracts"
            description="Month-to-month plans with no hidden fees"
          />
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-600 mb-8">
            Start by checking out our networking equipment, then find the perfect plan.
          </p>
          <Link 
            href="/devices"
            className="inline-block bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-600 transition"
          >
            Browse Devices
          </Link>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="text-center p-6">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 text-orange-600 rounded-full mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
