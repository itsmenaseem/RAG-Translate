import React, { useRef, useState, useEffect } from 'react';
import { formatDate } from '../utils/data_formater';
import ChatMessage from './ChatMessage';
import PdfIcon from './PdfIcon';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

export default function SessionDetail({ session, onBack }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false); // <-- NEW
  const endRef = useRef(null);
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]); // <-- include loading

  async function handleSend(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const user = { id: String(Date.now()), role: 'user', text: trimmed };
    setMessages((prev) => [...prev, user]);
    setInput('');
    setLoading(true); // <-- start loading

    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/v1/document/query?id=${session.session_id}&question=${trimmed}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const ai = {
        id: String(Date.now()),
        role: 'ai',
        text: response.data.answer
      };
      setMessages((prev) => [...prev, ai]);
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false); // <-- stop loading
    }
  }

  async function getSessionData() {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/v1/document/session/${session.session_id}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      setMessages([...response.data.session.chats]);
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message);
    }
  }

  useEffect(() => {
    getSessionData();
  }, [session]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M15 18l-6-6 6-6" strokeWidth="1.5" />
            </svg>
            Back
          </button>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{session.title}</h2>
            <p className="text-sm text-gray-500">
              {formatDate(session.createdAt)} • {session.pdfs.length} PDFs
            </p>
          </div>
        </div>
      </div>

      {/* PDFs */}
      {session.pdfs?.length > 0 && (
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <h3 className="text-sm font-medium text-gray-900 mb-2">Retrieved documents</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {session.pdfs.map((doc, idx) => (
              <div
                key={doc + idx}
                className="rounded-lg border border-gray-100 p-3 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-2 text-gray-700">
                  <PdfIcon className="w-4 h-4" />
                  <span className="text-sm font-medium">{doc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Chat */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="h-64 md:h-96 overflow-y-auto p-4 space-y-3">
          {messages.map((m) => (
            <ChatMessage key={m.id} role={m.role} text={m.text} />
          ))}

          {/* Loading bubble */}
          {loading && (
            <div className="flex items-start gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse"></div>
              <div className="bg-gray-100 px-3 py-2 rounded-lg text-sm text-gray-600 animate-pulse">
                Thinking...
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleSend}
          className="border-t border-gray-100 p-3 md:p-4 flex gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your documents..."
            disabled={loading}
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-sm hover:bg-indigo-500 transition-colors disabled:opacity-50"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" />
            </svg>
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
