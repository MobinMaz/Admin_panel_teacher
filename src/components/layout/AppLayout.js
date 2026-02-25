import { useMemo, useState } from 'react';
import { navItems } from '../../data/dashboardData';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

function AppLayout({ children }) {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('dashboard');

  const activeTitle = useMemo(() => {
    const selected = navItems.find((item) => item.id === activeItem);
    return selected ? selected.label : 'داشبورد';
  }, [activeItem]);

  return (
    <div dir="rtl" className="min-h-screen bg-slate-100 text-slate-800 antialiased">
      <Sidebar
        items={navItems}
        activeItem={activeItem}
        onSelectItem={setActiveItem}
        isOpen={isSidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="lg:pr-72">
        <Topbar title={activeTitle} onMenuClick={() => setSidebarOpen(true)} />
        <main className="mx-auto max-w-[1600px] space-y-6 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

export default AppLayout;
