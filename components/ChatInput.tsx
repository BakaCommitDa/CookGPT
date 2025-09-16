"use client";

interface ChatInputProps {
  input: string;
  handleInputChange: (e: any) => void;
  handleSubmit: (e: any) => void;
}

export default function ChatInput({
  input,
  handleInputChange,
  handleSubmit,
}: ChatInputProps) {
  return (
    <form onSubmit={handleSubmit} className="relative">
      <input 
        className="w-full py-4 pl-6 pr-16 text-lg bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-100 transition-all" 
        placeholder="Ask me something..." 
        type="text"
        onChange={handleInputChange}
        value={input}
      />
      <button 
        type="submit"
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-gray-200 text-gray-600 rounded-full p-2 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition-colors"
      >
        <span className="material-icons !text-2xl">send</span>
      </button>
    </form>
  );
}