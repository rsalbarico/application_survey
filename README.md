# CodeFlow Solutions - ReactJS Developer Application Form

A modern, multi-slide survey/application form for ReactJS Developer applicants built with Next.js 16, React 19, and Tailwind CSS. Features smooth fade and slide animations, progressive form questions, and data persistence.

## Features

✨ **15 Interactive Slides** with smooth fade & slide transitions
- Welcome slide with company branding
- Personal information (name, email, phone)
- Educational background (degree, university, graduation year)
- Technical skills (React experience, TypeScript, frameworks)
- Work experience (previous role, duration, portfolio)
- Job preferences (availability, salary, work type, additional skills)
- Review and submission page

🎨 **Modern Design**
- Clean, professional gradient UI with slate color palette
- Responsive design for all screen sizes
- Smooth animations and transitions between slides
- Progress bar showing completion status
- Interactive button selections with visual feedback

💾 **Data Persistence**
- Applications saved to JSON file on the backend
- RESTful API endpoints for submission and retrieval
- Admin dashboard to view all submissions at `/admin`

## Getting Started

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to start the application.

## Project Structure

```
/app
  /api
    /submit-form          # API route for form submission
  /admin                  # Admin dashboard for viewing submissions
  /slides                 # Individual slide components
  layout.tsx              # Root layout with metadata
  page.tsx                # Home page
  globals.css             # Global styles and animations

/components
  survey-form.tsx         # Main form component with slide management
  /slides                 # 15 slide components
```

## API Endpoints

### POST `/api/submit-form`
Submit an application form
- **Request**: JSON with application data
- **Response**: `{ success: true, message: "Application submitted successfully!" }`

### GET `/api/submit-form`
Retrieve all submitted applications
- **Response**: Array of application objects

## Slide Breakdown

1. **Welcome Slide** - Introduction with company logo and instructions
2. **Full Name** - Text input for applicant name
3. **Email** - Email address input
4. **Phone** - Phone number input
5. **Education Level** - Multiple choice for degree type
6. **University** - Text input for university name
7. **Graduation Year** - Dropdown year selector
8. **React Experience** - Multiple choice years of React experience
9. **TypeScript Knowledge** - Proficiency level selector
10. **Frontend Frameworks** - Multi-select framework experience
11. **Previous Role** - Text input for job title
12. **Role Duration** - Multiple choice years in previous role
13. **Portfolio URL** - URL input for portfolio/GitHub
14. **Availability** - Multiple choice start date options
15. **Salary Expectation** - Salary range selector
16. **Work Type** - Work arrangement preference (full-time, remote, etc.)
17. **Additional Skills** - Text area for additional skills/certifications
18. **Review & Submit** - Summary of all information with submit button

## Viewing Submissions

Navigate to `/admin` to view all submitted applications. The admin page includes:
- List of all submissions with quick stats
- Expandable details for each applicant
- Contact information, education, technical skills, and preferences
- Direct links to portfolios where provided

## Animations

Each slide features:
- **Fade-in animation** when transitioning to a new slide (0.5s)
- **Scale effects** on interactive buttons with hover states
- **Progress bar animation** showing form completion
- **Smooth transitions** between all state changes

## Customization

### Modify Company Info
Edit the company name and logo in `/components/slides/welcome-slide.tsx`:
- Company name in the heading
- Logo initials in the circular badge

### Change Questions
Modify the slide structure in `/components/survey-form.tsx` and create/edit individual slide components in `/components/slides/`

### Adjust Styling
All colors and animations are defined in component styles. Main color palette:
- Primary: Blue (`from-blue-500 to-cyan-500`)
- Success: Green (for submission)
- Interactive elements use various accent colors per slide

## Database

Applications are stored in `/public/applications.json` as a JSON file. The structure is:

```json
{
  "applications": [
    {
      "fullName": "John Doe",
      "email": "john@example.com",
      "phone": "+1 (555) 123-4567",
      "yearsExperience": 0,
      "highestDegree": "bachelor",
      "university": "MIT",
      "graduationYear": 2023,
      "reactExperience": 3,
      "typeScriptKnowledge": "advanced",
      "frontendFrameworks": ["next", "vue"],
      "previousRole": "Frontend Developer",
      "yearsInPreviousRole": 2,
      "portfolioUrl": "https://github.com/johndoe",
      "availableDate": "immediate",
      "salaryExpectation": "$100k-$120k",
      "workType": "full-time",
      "additionalSkills": "AWS, GraphQL, Docker",
      "submittedAt": "2024-02-03T10:30:00.000Z"
    }
  ]
}
```

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19 with TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Components**: shadcn/ui Button component

## Browser Support

Works on all modern browsers that support ES6 and CSS Grid/Flexbox.

## License

This project is open source and available for use.

## Support

For issues or questions, please refer to the Next.js documentation or React documentation.
