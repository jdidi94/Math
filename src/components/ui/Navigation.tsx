import { Link, useLocation } from 'react-router-dom';

interface NavItem {
  path: string;
  label: string;
}

const navItems: NavItem[] = [
  { path: '/chapitres/analyse', label: 'Analyse' },
  { path: '/chapitres/geometrie', label: 'Géométrie' },
  { path: '/chapitres/probabilites', label: 'Probabilités' },
  { path: '/exercices', label: 'Exercices' },
  { path: '/simulateurs', label: 'Simulateurs' },
  { path: '/dashboard', label: 'Révision' }
];

export function Navigation() {
  const location = useLocation();

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl font-bold hover:text-blue-200 transition-colors">
            BacMath
          </Link>
          <div className="flex space-x-1">
            {navItems.map((item) => {
              const isActive = location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-md transition-colors ${
                    isActive
                      ? 'bg-blue-700 text-white font-semibold'
                      : 'hover:bg-blue-500 text-blue-100'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}

