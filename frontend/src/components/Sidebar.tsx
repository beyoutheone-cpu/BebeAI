import { Link, useLocation } from 'react-router-dom';
import { ChatBubbleLeftIcon, Cog6ToothIcon, SparklesIcon } from '@heroicons/react/24/outline';

function Sidebar() {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col">
      <div className="p-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <SparklesIcon className="w-8 h-8 text-blue-600" />
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">BebeAI</h1>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        <Link
          to="/"
          className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
            isActive('/') 
              ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <ChatBubbleLeftIcon className="w-5 h-5" />
          <span>Chats</span>
        </Link>
        
        <Link
          to="/settings"
          className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
            isActive('/settings')
              ? 'bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Cog6ToothIcon className="w-5 h-5" />
          <span>Settings</span>
        </Link>
      </nav>
      
      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition">
          + New Chat
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
