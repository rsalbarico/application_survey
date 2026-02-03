'use client';

import { FormData } from '../survey-form';

interface SlideProps {
  data: FormData;
  onDataChange: (data: FormData) => void;
}

const educationLevels = [
  { value: 'high-school', label: 'High School Diploma' },
  { value: 'associate', label: 'Associate Degree' },
  { value: 'bachelor', label: 'Bachelor\'s Degree' },
  { value: 'master', label: 'Master\'s Degree' },
  { value: 'phd', label: 'PhD or Higher' },
  { value: 'self-taught', label: 'Self-Taught / Bootcamp' },
];

export default function EducationLevelSlide({
  data,
  onDataChange,
}: SlideProps) {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          What's your highest level of education?
        </h2>
        <p className="text-slate-600">
          Select the option that best describes your educational background.
        </p>
      </div>

      <div className="mt-8 space-y-3 max-h-96 overflow-y-auto">
        {educationLevels.map((level) => (
          <button
            key={level.value}
            onClick={() =>
              onDataChange({ ...data, highestDegree: level.value })
            }
            className={`w-full p-4 rounded-lg border-2 transition-all duration-300 transform hover:scale-102 ${
              data.highestDegree === level.value
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-slate-300 bg-white hover:border-slate-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-slate-900">
                {level.label}
              </span>
              {data.highestDegree === level.value && (
                <span className="text-blue-500 font-bold text-xl">✓</span>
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
