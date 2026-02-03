'use client';

import { FormData } from '../survey-form';

interface SlideProps {
  data: FormData;
  onDataChange: (data: FormData) => void;
}

const availabilityOptions = [
  { value: 'immediate', label: 'Immediate' },
  { value: '2-weeks', label: '2 Weeks' },
  { value: '1-month', label: '1 Month' },
  { value: '2-months', label: '2 Months' },
  { value: 'flexible', label: 'Flexible / Negotiable' },
];

export default function AvailabilitySlide({
  data,
  onDataChange,
}: SlideProps) {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          When can you start?
        </h2>
        <p className="text-slate-600">
          What's your availability to join our team?
        </p>
      </div>

      <div className="mt-8 space-y-3">
        {availabilityOptions.map((option) => (
          <button
            key={option.value}
            onClick={() =>
              onDataChange({ ...data, availableDate: option.value })
            }
            className={`w-full p-4 rounded-lg border-2 transition-all duration-300 transform hover:scale-102 ${
              data.availableDate === option.value
                ? 'border-teal-500 bg-teal-50 shadow-md'
                : 'border-slate-300 bg-white hover:border-slate-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-slate-900">
                {option.label}
              </span>
              {data.availableDate === option.value && (
                <span className="text-teal-500 font-bold text-xl">✓</span>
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
