'use client';

import { FormData } from '../survey-form';

interface SlideProps {
  data: FormData;
  onDataChange: (data: FormData) => void;
}

export default function GraduationYearSlide({
  data,
  onDataChange,
}: SlideProps) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 30 }, (_, i) => currentYear - i);

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          What year did you graduate?
        </h2>
        <p className="text-slate-600">
          Select your graduation year or expected graduation year.
        </p>
      </div>

      <div className="mt-8">
        <select
          value={data.graduationYear}
          onChange={(e) =>
            onDataChange({ ...data, graduationYear: parseInt(e.target.value) })
          }
          className="w-full px-6 py-4 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors duration-300 text-lg appearance-none cursor-pointer bg-white"
        >
          <option value="">Select a year...</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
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
      `}</style>
    </div>
  );
}
