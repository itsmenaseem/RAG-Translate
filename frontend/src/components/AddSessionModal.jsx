import React, { useEffect, useState } from 'react';
import PdfIcon from './PdfIcon';
import { truncateFile } from '../utils/data_formater';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';


export default function AddSessionModal({ isOpen, onClose, setSessions,setSelected }) {
  const [animateIn, setAnimateIn] = useState(false);
  const [title, setTitle] = useState('');
  const [files, setFiles] = useState([]);
  const token = useSelector((state)=>state.auth.token)
  useEffect(() => {
    if (isOpen) {
      setTitle('');
      setFiles([]);
      const id = setTimeout(() => setAnimateIn(true), 0);
      return () => clearTimeout(id);
    }
  }, [isOpen]);

  function closeWithAnimation() {
    setAnimateIn(false);
    setTimeout(onClose, 200);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData()
    formData.append("title",title);
    if (files && files.length > 0) {
        Array.from(files).forEach((file) => {
        formData.append("files", file);
        });
    }
    try {
        const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/v1/document/upload`,formData,{
            headers:{
                "Content-Type":"multipart/form-data",
                Authorization:`Bearer ${token}`
            }
        })
        setSessions((pre)=>[...pre,res.data.session])
        setSelected(res.data.session)
    } catch (error) {
        console.log(error);
        toast.error(error.response.data.message || error.message)
    }
    closeWithAnimation();
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${animateIn ? 'opacity-100' : 'opacity-0'}`} onClick={closeWithAnimation} />
      <div className={`relative w-full max-w-lg mx-4 bg-white rounded-xl shadow-xl transition-all duration-200 ${animateIn ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-2'}`} role="dialog" aria-modal="true">
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-lg font-semibold text-gray-900">New Session</h3>
            <button type="button" onClick={closeWithAnimation} className="p-2 rounded-md hover:bg-gray-100 text-gray-500" aria-label="Close">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M6 6l12 12M6 18L18 6" strokeWidth="1.5" />
              </svg>
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Session Title</label>
            <input type="text" className="mt-1 w-full rounded-lg border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 px-3 py-2" placeholder="e.g., Q4 Finance Review" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">PDF Upload</label>
            <div className="mt-1">
              <label className="flex items-center justify-center gap-2 w-full px-4 py-3 border border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-indigo-400 hover:text-indigo-600 transition-colors cursor-pointer bg-gray-50">
                <PdfIcon />
                <span className="text-sm font-medium">Choose PDF files</span>
                <input type="file" accept="application/pdf" multiple className="sr-only" onChange={(e) => {
                const selectedFiles = Array.from(e.target.files); 
                setFiles((prev) => [...prev, ...selectedFiles]); 
                }} />
              </label>
              {files.length > 0 && (
                <div className="mt-2 space-y-1 max-h-28 overflow-auto">
                  <p className="text-sm text-gray-500">{files.length} file(s) selected</p>
                  <div className="flex flex-wrap gap-1">
                    {files.slice(0, 6).map((f) => <span key={f.name} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{truncateFile(f.name)}</span>)}
                    {files.length > 6 && <span className="text-xs text-gray-500">+{files.length - 6} more</span>}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-2">
            <button type="submit" className="w-full inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-lg shadow-sm hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
              Save Session
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
