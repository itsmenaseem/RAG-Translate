import React from 'react';
import PdfIcon from './PdfIcon';
import { formatDate, truncateFile } from '../utils/data_formater';

export default function SessionCard({ session, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group text-left rounded-xl bg-white shadow-sm hover:shadow-md border border-gray-100 p-4 transition-all hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <h3 className="font-medium text-gray-900 line-clamp-2">{session.title}</h3>
          <p className="mt-1 text-xs text-gray-500">Created {formatDate(session.createdAt)}</p>
        </div>
        <div className="flex items-center gap-1 text-gray-500">
          <PdfIcon />
          <span className="text-sm font-medium">{session.pdfs.length}</span>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1">
        {session.pdfs.slice(0, 3).map((name) => (
          <span key={name} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
            {truncateFile(name)}
          </span>
        ))}
        {session.pdfs.length > 3 && <span className="text-xs text-gray-500">+{session.pdfs.length - 3} more</span>}
      </div>
    </button>
  );
}
