# CodeFlow Solutions - Quick Reference Guide

## 🚀 Quick Start

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## 📍 Key URLs

| URL | Purpose |
|-----|---------|
| `http://localhost:3000` | Main application form |
| `http://localhost:3000/admin` | View all submissions |
| `http://localhost:3000/api/submit-form` | Submit/retrieve applications |
| `http://localhost:3000/api/analytics` | Get statistics |

## 🎯 Most Important Files

```
survey-form.tsx          # Main form logic & state
/slides/*-slide.tsx     # 18 individual slide components
api/submit-form/route.ts # Database operations
admin/page.tsx           # Submission viewer
```

## 🔧 Common Customizations

### Change Company Name/Logo
**File**: `/components/slides/welcome-slide.tsx`
```tsx
<h1>CodeFlow Solutions</h1>  // ← Change here
<span className="text-white text-4xl font-bold">CF</span>  // ← Logo initials
```

### Add New Question
1. Create new file: `/components/slides/my-new-slide.tsx`
2. Follow existing slide structure
3. Add import to `survey-form.tsx`
4. Add to slides array

### Change Question Options
Edit the relevant slide file. Example:
```tsx
const options = [
  { value: 'option1', label: 'Option 1' },
  // Add/remove options here
];
```

### Change Colors
- **Button colors**: Each slide has its own color scheme
- **Progress bar**: `survey-form.tsx` - `from-blue-500 to-cyan-500`
- **Form background**: `page.tsx` - `bg-gradient-to-br from-slate-900`
- **Card background**: `survey-form.tsx` - `bg-white`

## 📝 Slide Template

```tsx
'use client';

import { FormData } from '../survey-form';

interface SlideProps {
  data: FormData;
  onDataChange: (data: FormData) => void;
  onNext: () => void;
}

export default function MySlide({ data, onDataChange }: SlideProps) {
  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          Question Title
        </h2>
        <p className="text-slate-600">
          Subtitle or helper text
        </p>
      </div>

      <div className="mt-8">
        {/* Input/Selection UI */}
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
```

## 📊 Form Data Structure

```typescript
interface FormData {
  fullName: string                    // Text input
  email: string                       // Email input
  phone: string                       // Phone input
  highestDegree: string              // Selection
  university: string                  // Text input
  graduationYear: number              // Dropdown year
  reactExperience: number             // Selection (years)
  typeScriptKnowledge: string        // Selection (level)
  frontendFrameworks: string[]        // Multi-select
  previousRole: string                // Text input
  yearsInPreviousRole: number        // Selection
  portfolioUrl: string                // URL input
  availableDate: string               // Selection
  salaryExpectation: string          // Selection
  workType: string                    // Selection
  additionalSkills: string            // Textarea
}
```

## 🎨 Button Variants

### Selection Button (Single Choice)
```tsx
<button
  onClick={() => onDataChange({ ...data, field: value })}
  className={`w-full p-4 rounded-lg border-2 transition-all ${
    data.field === value
      ? 'border-blue-500 bg-blue-50'
      : 'border-slate-300 bg-white'
  }`}
>
  <div className="flex items-center justify-between">
    <span>{label}</span>
    {data.field === value && <span className="text-blue-500">✓</span>}
  </div>
</button>
```

### Multi-select Button
```tsx
<button
  onClick={() => toggleItem(item)}
  className={`p-4 rounded-lg border-2 ${
    data.items.includes(item)
      ? 'border-emerald-500 bg-emerald-50'
      : 'border-slate-300 bg-white'
  }`}
>
  <span>{label}</span>
  {data.items.includes(item) && <span>✓</span>}
</button>
```

### Text Input
```tsx
<input
  type="text"
  value={data.field}
  onChange={(e) => onDataChange({ ...data, field: e.target.value })}
  placeholder="Placeholder text"
  className="w-full px-6 py-4 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
/>
```

## 🔌 API Examples

### Submit Application
```javascript
const response = await fetch('/api/submit-form', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData),
});
const data = await response.json();
console.log(data.success); // true/false
```

### Get All Applications
```javascript
const response = await fetch('/api/submit-form');
const applications = await response.json();
console.log(applications.length); // Total count
```

### Get Analytics
```javascript
const response = await fetch('/api/analytics');
const stats = await response.json();
console.log(stats.totalApplications);
console.log(stats.averageReactExperience);
```

## 🎨 Tailwind Classes Used

### Layout
```
flex, grid, space-y-*, gap-*
px-*, py-*, p-*
max-w-*
```

### Typography
```
text-sm, text-lg, text-xl, text-2xl, text-3xl, text-4xl
font-bold, font-medium, font-semibold
text-slate-*, text-blue-*, etc
leading-relaxed, text-balance
```

### Colors (by slide)
```
blue-500/600 (Welcome, Personal info)
cyan-500 (React experience)
purple-500 (TypeScript)
emerald-500 (Frameworks)
orange-500 (Role duration)
teal-500 (Availability)
rose-500 (Salary)
indigo-500 (Work type)
```

### Effects
```
rounded-lg, rounded-full
border-2, border-slate-300
shadow-lg, shadow-md
hover:scale-102, hover:scale-105
transition-all, transition-colors duration-300
```

## 📱 Responsive Patterns

```tsx
// Mobile first
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  {/* Single column on mobile, 2 columns on tablet+ */}
</div>

// Conditional hidden
<div className="hidden md:block">
  {/* Hidden on mobile, shown on tablet+ */}
</div>

// Conditional spacing
<div className="p-4 md:p-8 lg:p-12">
  {/* Different padding per breakpoint */}
</div>
```

## 🚨 Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| Form not submitting | Check `/public` is writable; restart dev server |
| API 404 error | Ensure route file is in `/app/api/[route]/route.ts` |
| Styling not applying | Clear `.next` folder; restart dev server |
| Admin page blank | Check `applications.json` exists in `/public` |
| Animation not working | Verify `globals.css` imports are correct |
| Input not updating | Check `onDataChange` is being called correctly |

## 🔍 Debug Tips

### Log current slide
```tsx
console.log('Current slide:', currentSlide);
console.log('Form data:', formData);
```

### Check API response
```tsx
const response = await fetch('/api/submit-form');
console.log('API response:', await response.json());
```

### Inspect form state
```tsx
// Add in any slide component
console.log('Slide data:', data);
```

## 📦 Dependencies

- **next**: "^15"
- **react**: "^19"
- **lucide-react**: Icons
- **tailwindcss**: "^4" Styling
- **@tawindcss/typography**: Markdown support

## 🎯 Next Steps for Production

1. **Database**: Migrate from JSON to a proper database (PostgreSQL, MySQL, MongoDB, etc.)
2. **Auth**: Add authentication for admin panel
3. **Validation**: Add input validation & sanitization
4. **Email**: Add confirmation emails on submission
5. **Analytics**: Integrate analytics service
6. **Monitoring**: Add error tracking (Sentry)
7. **Testing**: Add unit & e2e tests
8. **CI/CD**: Set up GitHub Actions
9. **Deployment**: Deploy to your hosting provider

## 💡 Pro Tips

- Use `SWR` instead of `useEffect` for data fetching
- Implement form validation before submission
- Use TypeScript strict mode for better type safety
- Consider dynamic imports for large component libraries
- Add loading states and error boundaries
- Implement proper error handling in API routes
- Use environment variables for configuration
- Add logging for debugging in production

## 🔗 Useful Links

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)
- [shadcn/ui](https://ui.shadcn.com)

---

**Last Updated**: February 2024
**Version**: 1.0
**Status**: Production Ready
