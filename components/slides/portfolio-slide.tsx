'use client';

import { FormData } from '../survey-form';

interface SlideProps {
  data: FormData;
  onDataChange: (data: FormData) => void;
}

export default function PortfolioSlide({ data, onDataChange }: SlideProps) {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          Do you have a portfolio or GitHub profile?
        </h2>
        <p className="text-slate-600">
          Share a link to your portfolio, GitHub profile, or any project
          showcasing your work.
        </p>
      </div>

      <div className="mt-8">
        <input
          type="url"
          value={data.portfolioUrl}
          onChange={(e) =>
            onDataChange({ ...data, portfolioUrl: e.target.value })
          }
          placeholder="https://github.com/yourprofile or your-portfolio.com"
          className="w-full px-6 py-4 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors duration-300 text-lg"
          autoFocus
        />
      </div>

      <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
        <p className="text-sm text-slate-600">
          <span className="font-semibold">Tip:</span> A strong portfolio can
          significantly improve your chances of success!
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
