import React, { useEffect, useState } from 'react';
import AddSessionModal from '../components/AddSessionModal';
import SessionGrid from '../components/SessionGrid';
import SessionDetail from '../components/SessionDetail';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice'; // adjust import path
import { toast } from 'react-toastify';

export default function Dashboard() {
  const [sessions, setSessions] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const token = useSelector((state) => state.auth.token);
  const dispatch = useDispatch();


  async function getAllSession() {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/v1/document/sessions`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setSessions([...res.data.sessions]);
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message || error.message)
    }
  }

  async function handleLogout (){
        try {
            await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/auth/logout`,{withCredentials:true})
            dispatch(logout())
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message || error.message)
        }
  }

  useEffect(() => {
    getAllSession();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {!selected && (
        <header className="sticky top-0 z-10 bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-lg md:text-xl font-semibold text-gray-900">
              RAG Dashboard
            </h1>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-sm hover:bg-indigo-500 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M11 11V5h2v6h6v2h-6v6h-2v-6H5v-2h6z" />
                </svg>
                Add Session
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg shadow-sm text-white bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 transition-all duration-200"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"
                  />
                </svg>
                Logout
              </button>
            </div>
          </div>
        </header>
      )}

      <main className="max-w-7xl mx-auto p-4 md:p-6">
        {!selected ? (
          <SessionGrid sessions={sessions} onOpen={setSelected} />
        ) : (
          <SessionDetail
            session={selected}
            onBack={() => setSelected(null)}
          />
        )}
      </main>

      <AddSessionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        setSessions = {setSessions}
        setSelected={setSelected}
      />
    </div>
  );
}
