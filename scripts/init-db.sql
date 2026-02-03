-- Create applications table to store survey responses
CREATE TABLE IF NOT EXISTS applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  
  -- Personal Information
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL,
  
  -- Experience & Employment
  years_of_experience INTEGER,
  employment_status TEXT,
  current_company TEXT,
  expected_salary INTEGER,
  
  -- Location & Preferences
  location TEXT,
  remote_preference TEXT,
  notice_period INTEGER,
  availability_date TEXT,
  
  -- Technical Skills
  react_experience_level TEXT,
  frontend_technologies TEXT,
  backend_experience TEXT,
  database_experience TEXT,
  testing_frameworks TEXT,
  
  -- Project & Experience
  largest_project_description TEXT,
  team_size TEXT,
  github_profile TEXT,
  portfolio_url TEXT,
  
  -- Soft Skills & Motivation
  team_collaboration_score INTEGER,
  problem_solving_scenario_answer TEXT,
  motivation TEXT,
  career_goals TEXT,
  
  -- Additional Info
  open_to_relocation BOOLEAN,
  additional_comments TEXT,
  
  -- Status
  status TEXT DEFAULT 'submitted'
);

-- Create index for email for faster lookups
CREATE UNIQUE INDEX IF NOT EXISTS idx_applications_email ON applications(email);

-- Create index for created_at for sorting
CREATE INDEX IF NOT EXISTS idx_applications_created_at ON applications(created_at DESC);
