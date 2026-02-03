'use client';

import { FormData } from '../survey-form';

interface SlideProps {
  data: FormData;
  onDataChange: (data: FormData) => void;
  onNext: () => void;
}

export default function PersonalInfoSlide({
  data,
  onDataChange,
}: SlideProps) {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          What's your full name?
        </h2>
        <p className="text-slate-600">
          Let's start with the basics. Please provide your full name.
        </p>
      </div>

      <div className="mt-8">
        <input
          type="text"
          value={data.fullName}
          onChange={(e) =>
            onDataChange({ ...data, fullName: e.target.value })
          }
          placeholder="Enter your full name"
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
