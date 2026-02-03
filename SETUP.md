# CodeFlow Solutions Application Form - Setup Guide

## Quick Start

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Access the application:**
   - Main Form: http://localhost:3000
   - Admin Dashboard: http://localhost:3000/admin
   - Analytics API: http://localhost:3000/api/analytics

## File Structure Overview

### Core Application Files

```
/app
├── page.tsx                    # Home page - loads the survey form
├── layout.tsx                  # Root layout with metadata
├── globals.css                 # Global styles and Tailwind setup
├── /api
│   ├── /submit-form/route.ts   # Form submission and retrieval API
│   └── /analytics/route.ts     # Analytics endpoint for statistics
└── /admin
    └── page.tsx                # Admin dashboard for viewing submissions

/components
├── survey-form.tsx             # Main form controller component
└── /slides
    ├── welcome-slide.tsx       # Slide 1: Welcome with logo
    ├── personal-info-slide.tsx # Slide 2: Full name input
    ├── email-slide.tsx         # Slide 3: Email input
    ├── phone-slide.tsx         # Slide 4: Phone input
    ├── education-level-slide.tsx # Slide 5: Degree selection
    ├── university-slide.tsx    # Slide 6: University name
    ├── graduation-year-slide.tsx # Slide 7: Year selector
    ├── react-experience-slide.tsx # Slide 8: React years experience
    ├── typescript-slide.tsx    # Slide 9: TypeScript proficiency
    ├── frameworks-slide.tsx    # Slide 10: Framework multi-select
    ├── previous-role-slide.tsx # Slide 11: Previous job title
    ├── role-duration-slide.tsx # Slide 12: Time in previous role
    ├── portfolio-slide.tsx     # Slide 13: Portfolio URL
    ├── availability-slide.tsx  # Slide 14: Start date options
    ├── salary-slide.tsx        # Slide 15: Salary range selector
    ├── work-type-slide.tsx     # Slide 16: Work arrangement type
    ├── skills-slide.tsx        # Slide 17: Additional skills textarea
    └── submit-slide.tsx        # Slide 18: Review & Submit

/public
└── applications.json           # Database file (auto-created)
```

## How It Works

### Form Flow

1. **User starts** at `/` which loads the `SurveyForm` component
2. **Progressive questions** displayed one per slide (18 total slides)
3. **Dynamic form state** managed in the parent `SurveyForm` component
4. **Each slide** updates the `formData` state on user selection
5. **Final slide** shows a summary of all responses
6. **Submit button** sends data to `/api/submit-form` via POST
7. **API route** saves data to `applications.json`
8. **Confirmation** shown and form resets for next applicant

### Admin Dashboard

1. **Access** at `/admin` to view all submissions
2. **Click any application** to expand and see full details
3. **View statistics** about applicants (experience, salary, preferences)
4. **Portfolio links** clickable for quick access to candidate work

### Animation Effects

Each slide features:
- **Fade-in animation** (0.5s ease-out) when entering
- **Scale hover effects** on interactive buttons
- **Progress bar animation** showing completion percentage
- **Smooth transitions** for all state changes

## Customization Guide

### 1. Change Company Info

Edit `/components/slides/welcome-slide.tsx`:
```tsx
<h1 className="text-4xl font-bold text-slate-900 mb-2">
  CodeFlow Solutions  // ← Change company name here
</h1>
```

### 2. Add/Remove Slides

In `/components/survey-form.tsx`, modify the `slides` array:
```tsx
const slides = [
  { component: WelcomeSlide, title: 'Welcome' },
  // Add or remove slides here
  { component: SubmitSlide, title: 'Review & Submit' },
];
```

### 3. Modify Question Options

Edit individual slide files. Example - changing salary ranges in `salary-slide.tsx`:
```tsx
const salaryRanges = [
  { value: '$60k-$80k', label: '$60k - $80k' },
  // Modify ranges here
];
```

### 4. Change Colors/Styling

Each slide has its own color scheme. To change globally, modify:
- Form background: `/app/page.tsx` (background gradient)
- Button colors: each slide component
- Progress bar: `survey-form.tsx` (blue-500 to cyan-500)

### 5. Add Form Validations

In `survey-form.tsx`, add validation before `handleNext()`:
```tsx
const handleNext = () => {
  if (!data.fullName.trim()) {
    alert('Please enter your name');
    return;
  }
  // Continue with navigation
};
```

## API Endpoints

### POST /api/submit-form
**Submit an application**

Request:
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "+1 (555) 123-4567",
  "reactExperience": 3,
  // ... other fields
}
```

Response:
```json
{
  "success": true,
  "message": "Application submitted successfully!"
}
```

### GET /api/submit-form
**Retrieve all submissions**

Response:
```json
[
  {
    "fullName": "John Doe",
    "email": "john@example.com",
    // ... all form data with timestamp
  }
]
```

### GET /api/analytics
**Get aggregated statistics**

Response:
```json
{
  "totalApplications": 42,
  "averageReactExperience": "4.2",
  "mostCommonTypeScriptLevel": "intermediate",
  "applicationsByWorkType": {
    "full-time": 28,
    "remote": 12,
    "hybrid": 2
  }
}
```

## Data Storage

Applications are stored in `/public/applications.json` as a JSON file:

```json
{
  "applications": [
    {
      "fullName": "Jane Smith",
      "email": "jane@example.com",
      "reactExperience": 5,
      "submittedAt": "2024-02-03T10:30:45.123Z"
      // ... all form fields
    }
  ]
}
```

To backup data:
```bash
cp public/applications.json public/applications.backup.json
```

## Troubleshooting

### Form not submitting?
- Check that `/public` directory exists and is writable
- Check browser console for API errors
- Verify all required fields are filled

### Admin page shows no submissions?
- Ensure `applications.json` was created in `/public`
- Check browser console for fetch errors
- Restart dev server

### Animations not working?
- Check that `globals.css` is imported in `layout.tsx`
- Verify Tailwind CSS is processing correctly
- Check for CSS conflicts in custom styles

### Port 3000 already in use?
```bash
npm run dev -- -p 3001
```

## Performance Tips

- Form loads entire slide library upfront (18 components)
- Consider code-splitting if adding many more slides:
  ```tsx
  const WelcomeSlide = dynamic(() => import('./slides/welcome-slide'));
  ```
- API stores data in JSON file (suitable for <1000 applications)
- For larger scale, migrate to proper database (Supabase, Neon, etc.)

## Deployment

The application is ready to deploy to any Node.js hosting platform:

1. Push to GitHub
2. Connect repository to your hosting provider
3. Environment variables: None required (uses `/public/applications.json`)
4. Deploy!

Note: For production with serverless environments where `/public` is read-only, you should:
- Use a proper database (PostgreSQL, MySQL, MongoDB, etc.)
- Use a key-value storage service
- Implement a backend service for data persistence

## Questions or Issues?

Refer to the main README.md for additional information or check the Next.js documentation for help.
