import fs from 'fs';
import path from 'path';

const DB_FILE = path.join(process.cwd(), 'public', 'applications.json');

export async function GET() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      return Response.json({
        totalApplications: 0,
        averageReactExperience: 0,
        mostCommonTypeScriptLevel: 'N/A',
        averageSalaryExpectation: 'N/A',
        applicationsByWorkType: {},
        applicationsByAvailability: {},
      });
    }

    const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
    const dbData = JSON.parse(fileContent);
    const applications = dbData.applications || [];

    if (applications.length === 0) {
      return Response.json({
        totalApplications: 0,
        averageReactExperience: 0,
        mostCommonTypeScriptLevel: 'N/A',
        averageSalaryExpectation: 'N/A',
        applicationsByWorkType: {},
        applicationsByAvailability: {},
      });
    }

    // Calculate analytics
    const totalApplications = applications.length;
    const averageReactExperience = (
      applications.reduce((sum: number, app: any) => sum + app.reactExperience, 0) /
      applications.length
    ).toFixed(1);

    // Most common TypeScript level
    const tsLevels = applications.map((app: any) => app.typeScriptKnowledge);
    const tsCount = tsLevels.reduce(
      (acc: Record<string, number>, level: string) => {
        acc[level] = (acc[level] || 0) + 1;
        return acc;
      },
      {}
    );
    const mostCommonTypeScriptLevel = Object.keys(tsCount).sort(
      (a, b) => tsCount[b] - tsCount[a]
    )[0];

    // Work type distribution
    const workTypes = applications.reduce(
      (acc: Record<string, number>, app: any) => {
        acc[app.workType] = (acc[app.workType] || 0) + 1;
        return acc;
      },
      {}
    );

    // Availability distribution
    const availability = applications.reduce(
      (acc: Record<string, number>, app: any) => {
        acc[app.availableDate] = (acc[app.availableDate] || 0) + 1;
        return acc;
      },
      {}
    );

    return Response.json({
      totalApplications,
      averageReactExperience,
      mostCommonTypeScriptLevel,
      applicationsByWorkType: workTypes,
      applicationsByAvailability: availability,
      submissionDates: applications.map((app: any) => ({
        name: app.fullName,
        date: app.submittedAt,
      })),
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    return Response.json(
      { error: 'Error fetching analytics' },
      { status: 500 }
    );
  }
}
