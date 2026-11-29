import { useQuery } from '@tanstack/react-query';
import { apiRequest } from '../../lib/api';
import { PageSpinner } from '../../components/Spinner';
import { ErrorState } from '../../components/States';
import { GraduationCap } from 'lucide-react';

const FALLBACK_MEMBERS = [
  {
    id: '1',
    name: 'Aryan Sharma',
    roll_number: '1024170135',
    role: 'Anonymization Pipeline & Backend Integration',
    individual_contribution: 'Anonymization Pipeline & Backend Integration',
  },
  {
    id: '2',
    name: 'Amitesh Kr. Singh',
    roll_number: '1024170149',
    role: 'Database deployment & Backend Integration',
    individual_contribution: 'Database deployment & Backend Integration',
  },
  {
    id: '3',
    name: 'Aniket Raj',
    roll_number: '1024170146',
    role: 'Frontend Development, UI/UX Design & Testing',
    individual_contribution: 'Frontend Development, UI/UX Design & Testing',
  },
  {
    id: '4',
    name: 'Chirag Lamba',
    roll_number: '1024170138',
    role: 'Frontend Development, Application Backend & Website Deployment',
    individual_contribution: 'Frontend Development, Application Backend & Website Deployment',
  },
];

export default function TeamPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['team'],
    queryFn: () => apiRequest('/api/project/team', {}, null),
  });

  if (isLoading) return <PageSpinner />;
  if (error && !data?.data) return <ErrorState message={error.message} />;

  const team = (data?.data && data.data.length > 0) ? data.data : FALLBACK_MEMBERS;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* ─── Page Header ──────────────────────────────────────── */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-950/80 border border-sky-500/30 text-sky-300 text-xs font-semibold mb-4 shadow-[0_0_12px_rgba(56,189,248,0.2)]">
          <GraduationCap className="w-3.5 h-3.5 text-sky-400" />
          Academic Semester Project • 2026
        </div>
        <h1 className="text-4xl font-extrabold text-white tracking-tight mb-3">
          The Team
        </h1>
        <p className="text-surface-400 text-base max-w-2xl mx-auto">
          Meet the engineers building Pharmacon and their dedicated project responsibilities.
        </p>
      </div>

      {/* ─── Member Detail Cards Grid ─────────────────────────── */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {team.map((member) => {
          const initials = member.name.split(' ').map(n => n[0]).join('').substring(0, 2);
          return (
            <div
              key={member.id || member.name}
              className="bg-[#0c1427]/80 border border-slate-800 rounded-2xl p-6 text-center hover:border-sky-500/40 hover:shadow-[0_0_20px_rgba(56,189,248,0.15)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-16 h-16 bg-gradient-to-tr from-sky-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(56,189,248,0.3)]">
                  <span className="text-slate-950 font-extrabold text-lg">{initials}</span>
                </div>
                <h3 className="font-bold text-white text-base">{member.name}</h3>
                <div className="inline-block px-2.5 py-0.5 rounded-full bg-slate-900 border border-slate-700/80 font-mono text-xs text-sky-400 font-medium mt-1.5">
                  Roll: {member.roll_number}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800/80 text-center">
                <p className="text-xs text-sky-300 font-medium leading-relaxed">
                  {member.individual_contribution || member.role}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
