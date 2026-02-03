import { Link, useLocation } from 'wouter';
import { Router, FileText, Zap } from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [location] = useLocation();
  
  const navItems = [
    { path: '/admin/devices', label: 'Devices', icon: Router, status: 'working' },
    { path: '/admin/plans', label: 'Plans', icon: FileText, status: 'todo' },
  ];
  
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top header */}
      <header className="bg-gray-900 text-white">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-orange-500" />
            <span className="text-xl font-bold">TFiber-X Admin</span>
          </div>
          <Link href="/" className="text-sm text-gray-400 hover:text-white transition">
            ← Back to Portal
          </Link>
        </div>
      </header>
      
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-800 min-h-[calc(100vh-64px)]">
          <nav className="p-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
              Management
            </p>
            <ul className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.path || location.startsWith(item.path + '/');
                
                return (
                  <li key={item.path}>
                    <Link
                      href={item.path}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                        isActive
                          ? 'bg-orange-600 text-white'
                          : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                      {item.status === 'todo' && (
                        <span className="ml-auto text-xs bg-yellow-500 text-yellow-900 px-2 py-0.5 rounded-full font-medium">
                          TODO
                        </span>
                      )}
                      {item.status === 'working' && (
                        <span className="ml-auto text-xs bg-green-500 text-green-900 px-2 py-0.5 rounded-full font-medium">
                          ✓
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>
        
        {/* Main content */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
