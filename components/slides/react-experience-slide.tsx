'use client';

import { FormData } from '../survey-form';

interface SlideProps {
  data: FormData;
  onDataChange: (data: FormData) => void;
}

const experienceOptions = [
  { value: 0, label: 'Less than 1 year' },
  { value: 1, label: '1-2 years' },
  { value: 3, label: '3-4 years' },
  { value: 5, label: '5-7 years' },
  { value: 8, label: '8+ years' },
];

export default function ReactExperienceSlide({
  data,
  onDataChange,
}: SlideProps) {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          How many years of React experience do you have?
        </h2>
        <p className="text-slate-600">
          This is crucial for the ReactJS Developer position. Be honest with
          your answer.
        </p>
      </div>

      <div className="mt-8 space-y-3">
        {experienceOptions.map((option) => (
          <button
            key={option.value}
            onClick={() =>
              onDataChange({ ...data, reactExperience: option.value })
            }
            className={`w-full p-4 rounded-lg border-2 transition-all duration-300 transform hover:scale-102 ${
              data.reactExperience === option.value
                ? 'border-cyan-500 bg-cyan-50 shadow-md'
                : 'border-slate-300 bg-white hover:border-slate-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-slate-900">
                {option.label}
              </span>
              {data.reactExperience === option.value && (
                <span className="text-cyan-500 font-bold text-xl">✓</span>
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
