'use client';

import React from "react"

import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface Application {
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
  submittedAt: string;
}

export default function AdminPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await fetch('/api/submit-form');
      const data = await response.json();
      setApplications(data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-white text-2xl">Loading applications...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Application Submissions
          </h1>
          <p className="text-slate-300">
            Total Applications: <span className="font-bold">{applications.length}</span>
          </p>
        </div>

        {applications.length === 0 ? (
          <div className="bg-slate-800 rounded-lg p-8 text-center">
            <p className="text-slate-300 text-lg">
              No applications submitted yet.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app, index) => (
              <div
                key={index}
                className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden hover:border-slate-600 transition-colors"
              >
                <button
                  onClick={() =>
                    setExpandedIndex(expandedIndex === index ? null : index)
                  }
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-750 transition-colors"
                >
                  <div className="text-left flex-1">
                    <h3 className="text-lg font-bold text-white">
                      {app.fullName}
                    </h3>
                    <p className="text-slate-400 text-sm">
                      {app.email} • {app.phone}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden md:block">
                      <p className="text-slate-300 text-sm">
                        {app.previousRole}
                      </p>
                      <p className="text-slate-500 text-xs">
                        React:{' '}
                        <span className="font-bold text-cyan-400">
                          {app.reactExperience}+ yrs
                        </span>
                      </p>
                    </div>
                    <ChevronDown
                      size={20}
                      className={`text-slate-400 transition-transform ${
                        expandedIndex === index ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {expandedIndex === index && (
                  <div className="bg-slate-750 px-6 py-4 border-t border-slate-700 animate-fade-in">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Section title="Personal Information">
                        <Item label="Email" value={app.email} />
                        <Item label="Phone" value={app.phone} />
                      </Section>

                      <Section title="Education">
                        <Item label="Degree" value={app.highestDegree} />
                        <Item label="University" value={app.university} />
                        <Item
                          label="Graduation Year"
                          value={app.graduationYear.toString()}
                        />
                      </Section>

                      <Section title="Technical Skills">
                        <Item
                          label="React Experience"
                          value={`${app.reactExperience}+ years`}
                        />
                        <Item
                          label="TypeScript"
                          value={app.typeScriptKnowledge}
                        />
                        <Item
                          label="Frontend Frameworks"
                          value={app.frontendFrameworks.join(', ') || 'None'}
                        />
                      </Section>

                      <Section title="Work Experience">
                        <Item label="Previous Role" value={app.previousRole} />
                        <Item
                          label="Duration"
                          value={`${app.yearsInPreviousRole}+ years`}
                        />
                        <Item
                          label="Portfolio"
                          value={
                            app.portfolioUrl ? (
                              <a
                                href={app.portfolioUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-cyan-400 hover:underline"
                              >
                                View Portfolio
                              </a>
                            ) : (
                              'Not provided'
                            )
                          }
                        />
                      </Section>

                      <Section title="Job Preferences">
                        <Item label="Availability" value={app.availableDate} />
                        <Item label="Salary" value={app.salaryExpectation} />
                        <Item label="Work Type" value={app.workType} />
                      </Section>

                      <Section title="Additional Skills">
                        <p className="text-slate-300 text-sm">
                          {app.additionalSkills || 'None provided'}
                        </p>
                      </Section>

                      <Section title="Submission">
                        <p className="text-slate-400 text-xs">
                          {new Date(app.submittedAt).toLocaleString()}
                        </p>
                      </Section>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            max-height: 0;
          }
          to {
            opacity: 1;
            max-height: 1000px;
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="font-bold text-white mb-3 text-sm uppercase tracking-wider">
        {title}
      </h4>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Item({
  label,
  value,
}: {
  label: string;
  value: string | React.ReactNode;
}) {
  return (
    <div className="flex justify-between items-start">
      <span className="text-slate-400 text-sm">{label}</span>
      <span className="text-slate-200 text-sm font-medium text-right ml-4">
        {value}
      </span>
    </div>
  );
}
