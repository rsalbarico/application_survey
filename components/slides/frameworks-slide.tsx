'use client';

import { FormData } from '../survey-form';

interface SlideProps {
  data: FormData;
  onDataChange: (data: FormData) => void;
}

const frameworks = [
  { value: 'next', label: 'Next.js' },
  { value: 'vue', label: 'Vue.js' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'remix', label: 'Remix' },
  { value: 'gatsby', label: 'Gatsby' },
];

export default function FrameworksSlide({ data, onDataChange }: SlideProps) {
  const toggleFramework = (framework: string) => {
    const updated = data.frontendFrameworks.includes(framework)
      ? data.frontendFrameworks.filter((f) => f !== framework)
      : [...data.frontendFrameworks, framework];
    onDataChange({ ...data, frontendFrameworks: updated });
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          Which frontend frameworks have you used?
        </h2>
        <p className="text-slate-600">
          Select all that apply. You can choose multiple frameworks.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3">
        {frameworks.map((framework) => (
          <button
            key={framework.value}
            onClick={() => toggleFramework(framework.value)}
            className={`p-4 rounded-lg border-2 transition-all duration-300 transform hover:scale-105 text-left ${
              data.frontendFrameworks.includes(framework.value)
                ? 'border-emerald-500 bg-emerald-50 shadow-md'
                : 'border-slate-300 bg-white hover:border-slate-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-slate-900">
                {framework.label}
              </span>
              {data.frontendFrameworks.includes(framework.value) && (
                <span className="text-emerald-500 font-bold text-xl">✓</span>
              )}
            </div>
          </button>
        ))}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out;
        }
        .hover\:scale-105:hover {
          transform: scale(1.05);
        }
      `}</style>
    </div>
  );
}
