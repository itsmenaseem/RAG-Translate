import React from 'react';

export default function PdfIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" strokeWidth="1.5" />
      <path d="M14 3v5h5" strokeWidth="1.5" />
      <path d="M7.5 16h1.2c.9 0 1.8-.7 1.8-1.8s-.9-1.8-1.8-1.8H7.5V16zm5.5-3.6H11V16h2c.9 0 1.5-.7 1.5-1.4 0-.8-.6-1.2-1.5-1.2zm1.5 3.6V12.4h2.5M14.5 14.1h1.5" strokeWidth="1.2" />
    </svg>
  );
}
