import React from 'react';
import SessionCard from './SessionCard';


export default function SessionGrid({ sessions, onOpen }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {sessions.map((s) => (
        <SessionCard key={s.session_id} session={s} onClick={() => onOpen(s)} />
      ))}
    </div>
  );
}
