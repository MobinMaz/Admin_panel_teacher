import { CloseIcon, NavIcons } from '../icons/Icons';

function Sidebar({ items, activeItem, onSelectItem, isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="بستن منو"
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-950/55 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 right-0 z-40 w-72 border-l border-slate-800 bg-slate-900 shadow-2xl transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-slate-800 px-5 py-5">
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-400">پنل مدیریت آموزشی</p>
              <h1 className="text-xl font-bold text-white">Teacher Admin</h1>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن"
              className="rounded-lg p-1 text-slate-300 transition hover:bg-slate-800 hover:text-white lg:hidden"
            >
              <CloseIcon />
            </button>
          </div>

          <nav className="flex-1 space-y-1 p-3">
            {items.map((item) => {
              const Icon = NavIcons[item.icon];
              const isActive = activeItem === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectItem(item.id);
                    onClose();
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    isActive
                      ? 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/30'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {Icon ? <Icon className="h-5 w-5" /> : null}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="border-t border-slate-800 px-5 py-4">
            <p className="text-xs text-slate-400">© 2026 Arsia</p>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
