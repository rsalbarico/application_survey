'use client';

import { FormData } from '../survey-form';

interface SlideProps {
  data: FormData;
  onDataChange: (data: FormData) => void;
}

const salaryRanges = [
  { value: '$60k-$80k', label: '$60k - $80k' },
  { value: '$80k-$100k', label: '$80k - $100k' },
  { value: '$100k-$120k', label: '$100k - $120k' },
  { value: '$120k-$150k', label: '$120k - $150k' },
  { value: '$150k+', label: '$150k+' },
  { value: 'negotiable', label: 'Negotiable' },
];

export default function SalarySlide({ data, onDataChange }: SlideProps) {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          What's your salary expectation?
        </h2>
        <p className="text-slate-600">
          Select the salary range that matches your expectations. This helps us
          ensure a good fit.
        </p>
      </div>

      <div className="mt-8 space-y-3">
        {salaryRanges.map((range) => (
          <button
            key={range.value}
            onClick={() =>
              onDataChange({ ...data, salaryExpectation: range.value })
            }
            className={`w-full p-4 rounded-lg border-2 transition-all duration-300 transform hover:scale-102 ${
              data.salaryExpectation === range.value
                ? 'border-rose-500 bg-rose-50 shadow-md'
                : 'border-slate-300 bg-white hover:border-slate-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-slate-900">
                {range.label}
              </span>
              {data.salaryExpectation === range.value && (
                <span className="text-rose-500 font-bold text-xl">✓</span>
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
