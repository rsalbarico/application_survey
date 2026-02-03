'use client';

import { FormData } from '../survey-form';

interface SlideProps {
  data: FormData;
  onDataChange: (data: FormData) => void;
}

export default function SkillsSlide({ data, onDataChange }: SlideProps) {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          Tell us about any additional skills or certifications
        </h2>
        <p className="text-slate-600">
          Share any other technical skills, certifications, or achievements
          that might be relevant to this position.
        </p>
      </div>

      <div className="mt-8">
        <textarea
          value={data.additionalSkills}
          onChange={(e) =>
            onDataChange({ ...data, additionalSkills: e.target.value })
          }
          placeholder="e.g., AWS certification, Python, Node.js, REST APIs, GraphQL, Database design, etc."
          className="w-full px-6 py-4 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors duration-300 text-lg resize-none h-32"
          autoFocus
        />
      </div>

      <div className="text-sm text-slate-600">
        <p>
          <span className="font-semibold">Max 500 characters</span> -{' '}
          {data.additionalSkills.length}/500
        </p>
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
