'use client';

import { FormData } from '../survey-form';

interface SlideProps {
  data: FormData;
  onDataChange: (data: FormData) => void;
}

const typeScriptOptions = [
  { value: 'none', label: 'No TypeScript Experience' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
  { value: 'expert', label: 'Expert' },
];

export default function TypeScriptSlide({ data, onDataChange }: SlideProps) {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          What's your TypeScript proficiency level?
        </h2>
        <p className="text-slate-600">
          TypeScript is an important part of modern React development.
        </p>
      </div>

      <div className="mt-8 space-y-3">
        {typeScriptOptions.map((option) => (
          <button
            key={option.value}
            onClick={() =>
              onDataChange({ ...data, typeScriptKnowledge: option.value })
            }
            className={`w-full p-4 rounded-lg border-2 transition-all duration-300 transform hover:scale-102 ${
              data.typeScriptKnowledge === option.value
                ? 'border-purple-500 bg-purple-50 shadow-md'
                : 'border-slate-300 bg-white hover:border-slate-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-slate-900">
                {option.label}
              </span>
              {data.typeScriptKnowledge === option.value && (
                <span className="text-purple-500 font-bold text-xl">✓</span>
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
        .hover\:scale-102:hover {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
}
