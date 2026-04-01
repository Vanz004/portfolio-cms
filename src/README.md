# Academic Portfolio Website with Dashboard

A modern, fully-featured academic portfolio website with an integrated content management dashboard.

## Features

### Main Website
- **Home Page**: Hero section, work showcase, specialization domains, about section, and contact information
- **Research & Publications**: Display books/publications with expandable research interests
- **Journals & Conferences**: Timeline-based publication list organized by year
- **Work Experience**: Professional timeline with alternating layouts
- **Open Projects**: Project listings with application modal forms
- **About Me**: Comprehensive profile with biography, contact info, CV download, research interests, office hours, and education timeline

### Dashboard Features
- **Secure Login**: Username-based authentication (username: `user`, password: `12345`)
- **Content Management**: Edit all website content through an intuitive interface
- **Section Editors**:
  - Home Page Editor
  - Research & Publications Editor (Add/Edit/Delete books and research interests)
  - Journals Editor (Add/Edit/Delete years and papers)
  - Experience Editor (Add/Edit/Delete work experiences with photos)
  - Projects Editor (Add/Edit/Delete open projects)
  - About Me Editor (Edit all profile information)

## Accessing the Dashboard

To access the dashboard, navigate to:
```
/dashboard
```

Login credentials:
- **Username**: `user`
- **Password**: `12345`

## How It Works

The website uses **localStorage** to persist all content changes. This means:
- All edits are stored in your browser's local storage
- Changes persist across browser sessions
- No backend server required
- Each browser/device maintains its own data

## Usage

1. **Viewing the Website**: Simply visit the main page to see your portfolio
2. **Editing Content**: 
   - Navigate to `/dashboard`
   - Login with the credentials
   - Select a section from the left sidebar
   - Make your edits
   - Click "Save" to persist changes
3. **Changes Reflect Immediately**: After saving, return to the main website to see your updates

## Dashboard Sections

### Home Page Editor
Edit hero section name/title, introduction text, about section quote and paragraphs, and contact message.

### Research & Publications
- **Books**: Add cover images, PDF links, publication years
- **Research Interests**: Add topics with detailed descriptions
- Actions: Add, Edit, Delete

### Journals & Conferences
- **Year-based Organization**: Add years, then add papers within each year
- **Papers**: Title and PDF link for each publication
- Automatically sorted by year (newest first)
- Actions: Add Year, Add Paper, Edit, Delete

### Work Experience
- **Timeline Format**: Experiences display in chronological order
- **Details**: Years, institution, position, courses taught, work description, optional photo
- New experiences added to the top
- Actions: Add, Edit, Delete

### Open Projects
- **Project Details**: Date range, name, description, tech stack
- Visible on main website with "Apply Now" functionality
- Actions: Add, Edit, Delete

### About Me
- **Biography**: Three-paragraph bio section
- **Contact Info**: Email, phone, office address, social links
- **Research Interests**: List of research areas
- **Office Hours**: Day and time schedule
- **Education**: Degree, field, university, years, details
- Actions: Edit only (no add/delete)

## Technical Details

- Built with React and TypeScript
- Styled with Tailwind CSS
- Data persistence via localStorage
- No backend required
- Fully client-side application

## Notes

- Content is stored locally in your browser
- Clearing browser data will reset content to placeholders
- For production use, consider implementing a proper backend
- Current authentication is for demonstration purposes only
