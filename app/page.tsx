"use client";
// hooks
import {
  useChat
} from "@ai-sdk/react";
// components
import ChatInput from "@/components/ChatInput";
import ChatOutput from "@/components/ChatOutput";

export default function Home() {
  // chat llm 业务 抽离
  const {
    input, /// 输入框的值
    messages, // 消息列表
    status, // 状态
    handleInputChange, // 输入框的变化
    handleSubmit // 提交
  } = useChat();
  
  return (
    <div className="container mx-auto p-4 md:p-8 flex flex-col h-screen">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">CookGPT</h1>
      </header>
      
      <main className="flex-grow overflow-y-auto bg-gray-100 rounded-xl shadow-md p-6 space-y-8">
        <ChatOutput messages={messages} status={status} />
      </main>
      
      <footer className="mt-8">
        <ChatInput
          input={input}
          handleInputChange={handleInputChange}
          handleSubmit={handleSubmit}
        />
      </footer>
    </div>
  )
}