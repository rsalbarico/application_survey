'use client';

import { useState } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import WelcomeSlide from './slides/welcome-slide';
import PersonalInfoSlide from './slides/personal-info-slide';
import EmailSlide from './slides/email-slide';
import PhoneSlide from './slides/phone-slide';
import EducationLevelSlide from './slides/education-level-slide';
import UniversitySlide from './slides/university-slide';
import GraduationYearSlide from './slides/graduation-year-slide';
import ReactExperienceSlide from './slides/react-experience-slide';
import TypeScriptSlide from './slides/typescript-slide';
import FrameworksSlide from './slides/frameworks-slide';
import PreviousRoleSlide from './slides/previous-role-slide';
import RoleDurationSlide from './slides/role-duration-slide';
import PortfolioSlide from './slides/portfolio-slide';
import AvailabilitySlide from './slides/availability-slide';
import SalarySlide from './slides/salary-slide';
import WorkTypeSlide from './slides/work-type-slide';
import SkillsSlide from './slides/skills-slide';
import SubmitSlide from './slides/submit-slide';

export interface FormData {
  fullName: string;
  email: string;
  phone: string;
  yearsExperience: number;
  highestDegree: string;
  university: string;
  graduationYear: number;
  reactExperience: number;
  typeScriptKnowledge: string;
  frontendFrameworks: string[];
  previousRole: string;
  yearsInPreviousRole: number;
  portfolioUrl: string;
  availableDate: string;
  salaryExpectation: string;
  workType: string;
  additionalSkills: string;
}

export default function SurveyForm() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    yearsExperience: 0,
    highestDegree: '',
    university: '',
    graduationYear: new Date().getFullYear(),
    reactExperience: 0,
    typeScriptKnowledge: '',
    frontendFrameworks: [],
    previousRole: '',
    yearsInPreviousRole: 0,
    portfolioUrl: '',
    availableDate: '',
    salaryExpectation: '',
    workType: '',
    additionalSkills: '',
  });

  const slides = [
    { component: WelcomeSlide, title: 'Welcome' },
    { component: PersonalInfoSlide, title: 'Full Name' },
    { component: EmailSlide, title: 'Email Address' },
    { component: PhoneSlide, title: 'Phone Number' },
    { component: EducationLevelSlide, title: 'Education Level' },
    { component: UniversitySlide, title: 'University' },
    { component: GraduationYearSlide, title: 'Graduation Year' },
    { component: ReactExperienceSlide, title: 'React Experience' },
    { component: TypeScriptSlide, title: 'TypeScript Knowledge' },
    { component: FrameworksSlide, title: 'Frontend Frameworks' },
    { component: PreviousRoleSlide, title: 'Previous Role' },
    { component: RoleDurationSlide, title: 'Role Duration' },
    { component: PortfolioSlide, title: 'Portfolio URL' },
    { component: AvailabilitySlide, title: 'Availability' },
    { component: SalarySlide, title: 'Salary Expectation' },
    { component: WorkTypeSlide, title: 'Work Type Preference' },
    { component: SkillsSlide, title: 'Additional Skills' },
    { component: SubmitSlide, title: 'Review & Submit' },
  ];

  const CurrentSlideComponent = slides[currentSlide].component;

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handlePrevious = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleSubmit = async (finalData: FormData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalData),
      });

      if (response.ok) {
        setCurrentSlide(0);
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          yearsExperience: 0,
          highestDegree: '',
          university: '',
          graduationYear: new Date().getFullYear(),
          reactExperience: 0,
          typeScriptKnowledge: '',
          frontendFrameworks: [],
          previousRole: '',
          yearsInPreviousRole: 0,
          portfolioUrl: '',
          availableDate: '',
          salaryExpectation: '',
          workType: '',
          additionalSkills: '',
        });
        alert('Application submitted successfully!');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error submitting application');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Progress Bar */}
          <div className="h-1 bg-slate-200">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-300"
              style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
            />
          </div>

          {/* Slide Content */}
          <div className="min-h-[600px] p-8 md:p-12">
            <div className="animate-fade-in">
              <CurrentSlideComponent
                data={formData}
                onDataChange={setFormData}
                onNext={handleNext}
                onSubmit={handleSubmit}
                isSubmitting={isSubmitting}
              />
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center p-8 bg-slate-50 border-t border-slate-200">
            <Button
              onClick={handlePrevious}
              disabled={currentSlide === 0}
              variant="outline"
              className="flex items-center gap-2 bg-transparent"
            >
              <ChevronLeft size={20} />
              Previous
            </Button>

            <div className="text-sm font-medium text-slate-600">
              {currentSlide + 1} / {slides.length}
            </div>

            {currentSlide < slides.length - 1 ? (
              <Button
                onClick={handleNext}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
              >
                Next
                <ChevronRight size={20} />
              </Button>
            ) : (
              <div />
            )}
          </div>
        </div>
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

        :global(.animate-fade-in) {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
