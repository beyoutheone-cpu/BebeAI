import { useState } from 'react';
import { useChatStore } from '../stores/chatStore';

function DashboardPage() {
  const { chats, createChat } = useChatStore();
  const [showNewChat, setShowNewChat] = useState(false);
  const [title, setTitle] = useState('');
  const [model, setModel] = useState('gpt-4');

  const handleCreateChat = () => {
    if (title.trim()) {
      createChat(title, model);
      setTitle('');
      setShowNewChat(false);
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Dashboard</h1>
        
        {showNewChat && (
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 mb-8 shadow">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">Create New Chat</h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Chat title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              />
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
              >
                <option value="gpt-4">GPT-4</option>
                <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                <option value="llama2">Llama 2</option>
              </select>
              <div className="flex gap-4">
                <button
                  onClick={handleCreateChat}
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition"
                >
                  Create
                </button>
                <button
                  onClick={() => setShowNewChat(false)}
                  className="flex-1 px-4 py-2 bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-lg font-medium transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {chats.map((chat) => (
            <div
              key={chat.id}
              className="bg-white dark:bg-slate-800 rounded-lg p-6 shadow hover:shadow-lg transition cursor-pointer"
            >
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{chat.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Model: {chat.model}</p>
              <p className="text-xs text-slate-500 dark:text-slate-500">
                {chat.messages.length} messages
              </p>
            </div>
          ))}
        </div>
        
        {chats.length === 0 && !showNewChat && (
          <div className="text-center py-12">
            <p className="text-slate-600 dark:text-slate-400 mb-6">No chats yet. Create your first one!</p>
            <button
              onClick={() => setShowNewChat(true)}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition"
            >
              Create New Chat
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;
