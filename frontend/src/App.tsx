import { Route, Switch, Link, useLocation, Redirect } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Home from './pages/Home';
import Devices from './pages/Devices';
import Plans from './pages/Plans';
import DevicesAdmin from './pages/admin/DevicesAdmin';
import PlansAdmin from './pages/admin/PlansAdmin';
import { Zap, Settings } from 'lucide-react';

const queryClient = new QueryClient();

function Navigation() {
  const [location] = useLocation();
  
  const isActive = (path: string) => location === path;
  
  return (
    <nav className="bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Zap className="w-6 h-6" />
            TFiber-X
          </Link>
          <div className="flex gap-6">
            <Link 
              href="/" 
              className={`hover:text-orange-200 transition ${isActive('/') ? 'font-semibold' : ''}`}
            >
              Home
            </Link>
            <Link 
              href="/devices" 
              className={`hover:text-orange-200 transition ${isActive('/devices') ? 'font-semibold' : ''}`}
            >
              Devices
            </Link>
            <Link 
              href="/plans" 
              className={`hover:text-orange-200 transition ${isActive('/plans') ? 'font-semibold' : ''}`}
            >
              Plans
            </Link>
            <Link 
              href="/admin/devices" 
              className={`flex items-center gap-1 hover:text-orange-200 transition ${location.startsWith('/admin') ? 'font-semibold' : ''}`}
            >
              <Settings className="w-4 h-4" />
              Admin
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/devices" component={Devices} />
          <Route path="/plans" component={Plans} />
          <Route path="/admin">
            <Redirect to="/admin/devices" />
          </Route>
          <Route path="/admin/devices" component={DevicesAdmin} />
          <Route path="/admin/plans" component={PlansAdmin} />
          <Route>
            <div className="container mx-auto px-4 py-16 text-center">
              <h1 className="text-2xl font-bold text-gray-800">404 - Page Not Found</h1>
            </div>
          </Route>
        </Switch>
      </div>
    </QueryClientProvider>
  );
}

export default App;
