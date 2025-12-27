# Resume Generator Frontend

## Overview
Next.js 15 frontend application for the Resume Generator with TypeScript and Tailwind CSS.

## Setup

1. Install dependencies:
```bash
cd frontend
npm install
```

2. Create `.env.local` file (note: this file is gitignored):
```bash
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local
```

3. Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Landing page
│   ├── create/
│   │   └── page.tsx         # Create resume page
│   ├── resume/
│   │   └── [id]/
│   │       └── page.tsx     # Resume view/edit page (TO BE CREATED)
│   └── resumes/
│       └── page.tsx         # List resumes page (TO BE CREATED)
├── lib/
│   ├── api.ts               # Axios client
│   ├── apiService.ts        # API service functions
│   ├── types.ts             # TypeScript types
│   └── utils.ts             # Utility functions
└── components/              # TO BE CREATED
    ├── resume/
    │   ├── ResumeForm.tsx
    │   ├── ResumePreview.tsx
    │   └── TemplateSelector.tsx
    └── comments/
        ├── CommentPanel.tsx
        └── CommentItem.tsx
```

## Completed Features

✅ Project setup with Next.js 15, TypeScript, and Tailwind CSS
✅ Custom design system matching original app
✅ API client configuration
✅ TypeScript type definitions
✅ API service functions for all endpoints
✅ Landing page with features
✅ Resume creation page (basic form)

## Remaining Work

### High Priority
1. **Resume View/Edit Page** (`/resume/[id]/page.tsx`)
   - Display resume with selected template
   - Edit mode toggle
   - Template selector
   - Comments panel integration
   - PDF export button

2. **Resume List Page** (`/resumes/page.tsx`)
   - List all user resumes
   - Search and filter
   - Delete functionality

3. **Template Components** (`/components/resume/templates/`)
   - ModernTemplate.tsx
   - CreativeTemplate.tsx
   - TechTemplate.tsx
   - ExecutiveTemplate.tsx
   - MinimalistTemplate.tsx
   - BoldTemplate.tsx

4. **Comment System** (`/components/comments/`)
   - CommentPanel.tsx - Sidebar for comments
   - CommentItem.tsx - Individual comment display
   - CommentForm.tsx - Add new comments
   - RevisionHistory.tsx - View revision history

### Medium Priority
5. **Enhanced Form Components**
   - Add Experience section to create page
   - Add Projects section to create page
   - Add Achievements section to create page
   - Form validation
   - Auto-save functionality

6. **UI Components** (`/components/ui/`)
   - Button.tsx
   - Input.tsx
   - Textarea.tsx
   - Card.tsx
   - Modal.tsx

### Low Priority
7. **Additional Features**
   - Loading states
   - Error handling
   - Toast notifications
   - Responsive design improvements

## API Integration

All API calls are configured in `src/lib/apiService.ts`:

- **Resume API**: Create, read, update, delete, enhance, export PDF
- **Comment API**: Create, list, update, delete, apply
- **Revision API**: List, get, restore

## Environment Variables

Create `.env.local` with:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Running with Backend

1. Start the backend server (in `/backend`):
```bash
cd backend
uvicorn app.main:app --reload
```

2. Start the frontend (in `/frontend`):
```bash
cd frontend
npm run dev
```

3. Access the application at `http://localhost:3000`

## Design System

The application uses a custom design system with:
- **Colors**: Purple gradient theme (#667eea to #764ba2)
- **Typography**: Inter (sans), Playfair Display (display), JetBrains Mono (mono)
- **Effects**: Glassmorphism, gradients, animations
- **Spacing**: Consistent spacing scale (xs, sm, md, lg, xl)

## Next Steps

1. Complete the resume view/edit page with template rendering
2. Implement the comment system for feedback
3. Add remaining form sections (experience, projects, achievements)
4. Create template components for all 6 designs
5. Add PDF export functionality
6. Implement revision history viewer
7. Add loading and error states
8. Test full workflow end-to-end

## Notes

- The frontend is designed to work seamlessly with the Python FastAPI backend
- All components use TypeScript for type safety
- Tailwind CSS is configured with custom design tokens
- The application follows Next.js 15 App Router conventions
