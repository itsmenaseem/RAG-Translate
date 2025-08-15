import React from 'react';

export default function ChatMessage({ role, text }) {
  const isUser = role === 'user';
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`${isUser ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-800'} max-w-[80%] rounded-2xl px-3 py-2 shadow-sm`}>
        <p className="text-sm whitespace-pre-wrap leading-relaxed">{text}</p>
      </div>
    </div>
  );
}
