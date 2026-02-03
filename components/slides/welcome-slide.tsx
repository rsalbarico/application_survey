'use client';

import { FormData } from '../survey-form';

interface SlideProps {
  data: FormData;
  onDataChange: (data: FormData) => void;
  onNext: () => void;
  onSubmit?: (data: FormData) => void;
  isSubmitting?: boolean;
}

export default function WelcomeSlide({
  data,
  onDataChange,
  onNext,
}: SlideProps) {
  return (
    <div className="text-center py-12 animate-slide-in">
      {/* Logo */}
      <div className="mb-8 flex justify-center">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform duration-300">
          <span className="text-white text-4xl font-bold">CF</span>
        </div>
      </div>

      <h1 className="text-4xl font-bold text-slate-900 mb-2">
        CodeFlow Solutions
      </h1>
      <p className="text-xl text-slate-600 mb-4">
        ReactJS Developer Application
      </p>

      <div className="max-w-2xl mx-auto mb-12">
        <p className="text-slate-700 text-lg leading-relaxed mb-6">
          Welcome to CodeFlow Solutions! We're excited to learn more about you
          and your qualifications for our ReactJS Developer position.
        </p>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg text-left">
          <p className="text-slate-700 font-semibold mb-3">
            This form will take approximately 5-10 minutes to complete.
          </p>
          <ul className="text-slate-700 space-y-2 text-sm">
            <li className="flex items-start">
              <span className="text-blue-500 mr-3 font-bold">✓</span>
              <span>Answer questions about your experience and background</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-3 font-bold">✓</span>
              <span>Share your technical skills and qualifications</span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-500 mr-3 font-bold">✓</span>
              <span>Tell us about your career goals and preferences</span>
            </li>
          </ul>
        </div>
      </div>

      <button
        onClick={onNext}
        className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-3 px-12 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 inline-block"
      >
        Start Application →
      </button>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-in {
          animation: slideIn 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
