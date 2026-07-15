import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getStudyPlanById } from '../services/studyplan';
import type { StudyPlan } from '../types';

const PlanView = () => {
  const { id } = useParams();
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) {
      setError('Invalid plan ID');
      setLoading(false);
      return;
    }

    let isMounted = true;

    const fetchPlan = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await getStudyPlanById(id);
        if (isMounted) {
          setPlan(data);
        }
      } catch (err: any) {
        if (isMounted) {
          setError(err.response?.data?.message || 'Failed to load study plan');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchPlan();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-8">
        <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600 shadow-sm">
          Loading your study plan...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 p-8">
        <div className="mx-auto max-w-3xl rounded-xl border border-red-200 bg-red-50 p-8 text-center text-red-700 shadow-sm">
          <p className="font-medium">{error}</p>
          <Link to="/dashboard" className="mt-4 inline-block text-sm text-slate-700 hover:text-slate-900">
            Back to dashboard
          </Link>
        </div>
      </div>
    );
  }

  if (!plan) {
    return null;
  }

  const syllabusTitle = typeof plan.syllabusId === 'string'
    ? 'Uploaded syllabus'
    : plan.syllabusId?.title || 'Uploaded syllabus';

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <Link to="/dashboard" className="mb-4 inline-block text-sm text-slate-500 hover:text-slate-800">
            ← Back to dashboard
          </Link>
          <h1 className="text-2xl font-semibold text-slate-800">{plan.title}</h1>
          <p className="mt-2 text-sm text-slate-600">
            {syllabusTitle} • {plan.totalDays} days
          </p>
        </div>

        <div className="space-y-4">
          {plan.plan.map((day) => (
            <div key={day.day} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-800">Day {day.day}</h2>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {day.duration}
                </span>
              </div>
              <p className="text-base font-medium text-slate-700">{day.topic}</p>
              <ul className="mt-3 space-y-2">
                {day.tasks.map((task, index) => (
                  <li key={`${day.day}-${index}`} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-slate-400" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlanView;