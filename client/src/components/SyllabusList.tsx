import type { Syllabus } from '../types';

interface Props {
  syllabuses: Syllabus[];
  onGenerate: (syllabusId: string) => void;
  generatingId: string | null;
}

const SyllabusList = ({ syllabuses, onGenerate, generatingId }: Props) => {
  if (syllabuses.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 text-sm text-slate-500">
        No syllabuses uploaded yet.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-base font-semibold text-slate-800 mb-4">Your syllabuses</h2>
      <ul className="space-y-3">
        {syllabuses.map((s) => (
          <li
            key={s._id}
            className="flex items-center justify-between border border-slate-100 rounded-md px-4 py-3"
          >
            <div>
              <p className="text-sm font-medium text-slate-800">{s.title}</p>
              <p className="text-xs text-slate-500">{s.fileName}</p>
            </div>
            <button
              onClick={() => onGenerate(s._id)}
              disabled={generatingId === s._id}
              className="text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md px-3 py-1.5 font-medium disabled:opacity-50"
            >
              {generatingId === s._id ? 'Generating...' : 'Generate plan'}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SyllabusList;