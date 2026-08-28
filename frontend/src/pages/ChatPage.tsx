function ChatPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex justify-end">
            <div className="bg-blue-600 text-white rounded-lg px-4 py-2 max-w-xs">
              Hello, how can I help you?
            </div>
          </div>
          <div className="flex">
            <div className="bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg px-4 py-2 max-w-xs">
              I'm here to assist you with anything you need!
            </div>
          </div>
        </div>
      </div>
      
      <div className="border-t border-slate-200 dark:border-slate-800 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white"
            />
            <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition">
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatPage;
