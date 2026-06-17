import { useParams } from 'react-router-dom';

const PlanView = () => {
  const { id } = useParams();
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <p className="text-slate-600">Plan view for ID: {id} — coming next.</p>
    </div>
  );
};

export default PlanView;