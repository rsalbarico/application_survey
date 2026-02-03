import fs from 'fs';
import path from 'path';

const DB_FILE = path.join(process.cwd(), 'public', 'applications.json');

interface ApplicationData {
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

function ensureDbFile() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ applications: [] }, null, 2));
  }
}

export async function POST(request: Request) {
  try {
    ensureDbFile();
    
    const data: ApplicationData = await request.json();
    
    const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
    const dbData = JSON.parse(fileContent);
    
    dbData.applications.push({
      ...data,
      submittedAt: new Date().toISOString(),
    });
    
    fs.writeFileSync(DB_FILE, JSON.stringify(dbData, null, 2));
    
    return Response.json({
      success: true,
      message: 'Application submitted successfully!',
    });
  } catch (error) {
    console.error('Error submitting form:', error);
    return Response.json(
      { success: false, message: 'Error submitting form' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    ensureDbFile();
    const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
    const dbData = JSON.parse(fileContent);
    return Response.json(dbData.applications);
  } catch (error) {
    console.error('Error reading applications:', error);
    return Response.json([], { status: 500 });
  }
}
