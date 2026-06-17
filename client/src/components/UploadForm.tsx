import { useState, type FormEvent } from 'react';
import { uploadSyllabus } from '../services/syllabus';
import type { Syllabus } from '../types';

interface Props {
  onUploaded: (syllabus: Syllabus) => void;
}

const UploadForm = ({ onUploaded }: Props) => {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a PDF file');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const syllabus = await uploadSyllabus(title, file);
      onUploaded(syllabus);
      setTitle('');
      setFile(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-base font-semibold text-slate-800 mb-4">Upload syllabus</h2>

      {error && (
        <div className="mb-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-md px-3 py-2">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Title (e.g. Data Structures)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
        />

        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          required
          className="w-full text-sm text-slate-600 border border-slate-300 rounded-md px-3 py-2 file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:bg-slate-100 file:text-sm file:font-medium hover:file:bg-slate-200"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-slate-800 text-white rounded-md py-2 text-sm font-medium hover:bg-slate-700 transition disabled:opacity-50"
        >
          {loading ? 'Uploading...' : 'Upload PDF'}
        </button>
      </form>
    </div>
  );
};

export default UploadForm;