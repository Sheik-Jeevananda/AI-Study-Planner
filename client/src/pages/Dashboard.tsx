import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getSyllabuses } from '../services/syllabus';
import { generateStudyPlan } from '../services/studyplan';
import type { Syllabus } from '../types';
import UploadForm from '../components/UploadForm';
import SyllabusList from '../components/SyllabusList';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [syllabuses, setSyllabuses] = useState<Syllabus[]>([]);
  const [generatingId, setGeneratingId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const loadSyllabuses = async () => {
    try {
      const data = await getSyllabuses();
      setSyllabuses(data);
    } catch {
      setError('Failed to load syllabuses');
    }
  };

  useEffect(() => {
    loadSyllabuses();
  }, []);

  const handleUploaded = (newSyllabus: Syllabus) => {
    setSyllabuses((prev) => [newSyllabus, ...prev]);
  };

  const handleGenerate = async (syllabusId: string) => {
    setGeneratingId(syllabusId);
    setError('');
    try {
      const plan = await generateStudyPlan(syllabusId, 7);
      navigate(`/plan/${plan._id}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to generate plan');
    } finally {
      setGeneratingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-xl font-semibold text-slate-800">
            Welcome, {user?.name}
          </h1>
          <button
            onClick={logout}
            className="text-sm text-slate-500 hover:text-slate-800"
          >
            Logout
          </button>
        </div>

        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-md px-3 py-2">
            {error}
          </div>
        )}

        <div className="space-y-6">
          <UploadForm onUploaded={handleUploaded} />
          <SyllabusList
            syllabuses={syllabuses}
            onGenerate={handleGenerate}
            generatingId={generatingId}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;