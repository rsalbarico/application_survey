'use client';

import { FormData } from '../survey-form';

interface SlideProps {
  data: FormData;
  onDataChange: (data: FormData) => void;
}

const durationOptions = [
  { value: 1, label: 'Less than 1 year' },
  { value: 2, label: '1-2 years' },
  { value: 4, label: '2-4 years' },
  { value: 6, label: '4-6 years' },
  { value: 10, label: '6+ years' },
];

export default function RoleDurationSlide({
  data,
  onDataChange,
}: SlideProps) {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          How long were you in that role?
        </h2>
        <p className="text-slate-600">
          Select the duration of your most recent position.
        </p>
      </div>

      <div className="mt-8 space-y-3">
        {durationOptions.map((option) => (
          <button
            key={option.value}
            onClick={() =>
              onDataChange({ ...data, yearsInPreviousRole: option.value })
            }
            className={`w-full p-4 rounded-lg border-2 transition-all duration-300 transform hover:scale-102 ${
              data.yearsInPreviousRole === option.value
                ? 'border-orange-500 bg-orange-50 shadow-md'
                : 'border-slate-300 bg-white hover:border-slate-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-slate-900">
                {option.label}
              </span>
              {data.yearsInPreviousRole === option.value && (
                <span className="text-orange-500 font-bold text-xl">✓</span>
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
