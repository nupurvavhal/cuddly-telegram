import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PageHeader = ({ title, subtitle }) => {
    const navigate = useNavigate();

    return (
        <div className="flex items-center gap-4 mb-6">
            <button
                onClick={() => navigate(-1)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                aria-label="Go back"
            >
                <ArrowLeft size={20} />
            </button>
            <div>
                <h1 className="text-2xl font-bold text-white">{title}</h1>
                {subtitle && <p className="text-sm text-slate-400">{subtitle}</p>}
            </div>
        </div>
    );
};

export default PageHeader;
