import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Code, FileText, BookOpen, User, Search, History, CheckSquare, Award, Rocket } from 'lucide-react';

function DashboardLayout() {
  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { path: '/dashboard/analyze', label: 'Analyze JD', icon: <Search className="w-5 h-5" /> },
    { path: '/dashboard/history', label: 'History', icon: <History className="w-5 h-5" /> },
    { path: '/dashboard/practice', label: 'Practice', icon: <Code className="w-5 h-5" /> },
    { path: '/dashboard/assessments', label: 'Assessments', icon: <FileText className="w-5 h-5" /> },
    { path: '/dashboard/resources', label: 'Resources', icon: <BookOpen className="w-5 h-5" /> },
    { path: '/dashboard/profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
    { path: '/prp/07-test', label: 'Test Checklist', icon: <CheckSquare className="w-5 h-5" />, divider: true },
    { path: '/prp/proof', label: 'Proof', icon: <Award className="w-5 h-5" /> },
    { path: '/prp/08-ship', label: 'Ship', icon: <Rocket className="w-5 h-5" /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r border-gray-200">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-primary">Placement Prep</h2>
        </div>
        <nav className="px-4">
          {navItems.map((item) => (
            <div key={item.path}>
              {item.divider && <div className="border-t border-gray-200 my-4"></div>}
              <NavLink
                to={item.path}
                end={item.path === '/dashboard'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                    isActive
                      ? 'bg-indigo-50 text-primary font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            </div>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">Placement Prep</h1>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
              U
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
