'use client';

import { FormData } from '../survey-form';

interface SlideProps {
  data: FormData;
  onDataChange: (data: FormData) => void;
}

export default function UniversitySlide({ data, onDataChange }: SlideProps) {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          Which university did you attend?
        </h2>
        <p className="text-slate-600">
          Enter the name of your university or educational institution.
        </p>
      </div>

      <div className="mt-8">
        <input
          type="text"
          value={data.university}
          onChange={(e) =>
            onDataChange({ ...data, university: e.target.value })
          }
          placeholder="e.g., MIT, Stanford, Carnegie Mellon"
          className="w-full px-6 py-4 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors duration-300 text-lg"
          autoFocus
        />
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
