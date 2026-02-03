'use client';

import { FormData } from '../survey-form';

interface SlideProps {
  data: FormData;
  onDataChange: (data: FormData) => void;
  onSubmit?: (data: FormData) => void;
  isSubmitting?: boolean;
}

export default function SubmitSlide({
  data,
  onSubmit,
  isSubmitting,
}: SlideProps) {
  return (
    <div className="animate-fade-in space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          Review Your Application
        </h2>
        <p className="text-slate-600">
          Please review your information before submitting.
        </p>
      </div>

      <div className="max-h-96 overflow-y-auto space-y-4">
        <ReviewSection
          title="Personal Information"
          items={[
            { label: 'Full Name', value: data.fullName },
            { label: 'Email', value: data.email },
            { label: 'Phone', value: data.phone },
          ]}
        />

        <ReviewSection
          title="Education"
          items={[
            { label: 'Highest Degree', value: data.highestDegree },
            { label: 'University', value: data.university },
            { label: 'Graduation Year', value: data.graduationYear.toString() },
          ]}
        />

        <ReviewSection
          title="Technical Skills"
          items={[
            { label: 'React Experience', value: `${data.reactExperience}+ years` },
            { label: 'TypeScript Knowledge', value: data.typeScriptKnowledge },
            {
              label: 'Frontend Frameworks',
              value: data.frontendFrameworks.join(', ') || 'None selected',
            },
          ]}
        />

        <ReviewSection
          title="Work Experience"
          items={[
            { label: 'Previous Role', value: data.previousRole },
            {
              label: 'Duration in Role',
              value: `${data.yearsInPreviousRole}+ years`,
            },
            { label: 'Portfolio URL', value: data.portfolioUrl || 'Not provided' },
          ]}
        />

        <ReviewSection
          title="Job Preferences"
          items={[
            { label: 'Available Start Date', value: data.availableDate },
            { label: 'Salary Expectation', value: data.salaryExpectation },
            { label: 'Work Type', value: data.workType },
            {
              label: 'Additional Skills',
              value: data.additionalSkills || 'None provided',
            },
          ]}
        />
      </div>

      <button
        onClick={() => onSubmit?.(data)}
        disabled={isSubmitting}
        className={`w-full py-4 px-6 rounded-lg font-bold text-white text-lg transition-all duration-300 transform hover:scale-105 ${
          isSubmitting
            ? 'bg-slate-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600'
        }`}
      >
        {isSubmitting ? 'Submitting...' : '✓ Submit Application'}
      </button>

      <p className="text-sm text-slate-600 text-center">
        By submitting this form, you agree to be contacted about your
        application.
      </p>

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

function ReviewSection({
  title,
  items,
}: {
  title: string;
  items: Array<{ label: string; value: string }>;
}) {
  return (
    <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
      <h3 className="font-bold text-slate-900 mb-3 text-lg">{title}</h3>
      <div className="space-y-2">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex justify-between items-start text-sm border-t border-slate-200 pt-2"
          >
            <span className="font-medium text-slate-600">{item.label}</span>
            <span className="text-slate-900 text-right max-w-xs break-words">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
