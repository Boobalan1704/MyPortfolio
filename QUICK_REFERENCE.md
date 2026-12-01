# 🚀 Quick Reference Guide - Code Examples

This document provides code snippets for common edits.

---

## 1️⃣ UPDATE TEXT CONTENT

### Edit About Section
**File:** `src/components/About.jsx`

```jsx
// Find this section and update text:
const aboutText = `
  Your first paragraph here...
  
  Your second paragraph...
  
  Your third paragraph...
`

// Update stats:
const stats = [
  {
    label: '2+ Years',
    value: 'Professional Experience',
    highlight: true
  },
  {
    label: '5+ Certifications',
    value: 'Industry Recognized',
    highlight: false
  },
  {
    label: '1st Rank',
    value: 'Department Rank',
    highlight: true
  }
]
```

### Edit Skills
**File:** `src/components/Skills.jsx`

```jsx
const skills = {
  'Low Code & Enterprise': ['OutSystems', 'OutSystems OData', 'Service APIs'],
  'API & Backend': ['REST APIs', 'JSON', 'SQL Server', 'MySQL'],
  'Frontend': ['React', 'HTML/CSS', 'JavaScript'],
  'Testing': ['Selenium WebDriver', 'Test Automation', 'Manual Testing'],
  'ML & Data': ['Python', 'Pandas', 'Numpy', 'Machine Learning', 'TensorFlow'],
  'Tools': ['Git', 'VS Code', 'Visual Studio', 'Azure']
}

// To add a new skill category:
const skills = {
  'Your New Category': ['Skill 1', 'Skill 2', 'Skill 3'],
  // ... rest of categories
}
```

### Edit Projects
**File:** `src/components/Projects.jsx`

```jsx
const projects = [
  {
    id: 1,
    title: 'Flight Reservation System',
    description: 'A comprehensive web application for booking flights',
    technologies: ['React', 'Node.js', 'MongoDB'],
    link: 'https://github.com/your-repo'
  },
  // Add more projects like this...
]

// To add a new project:
{
  id: 5,                                    // New ID
  title: 'Your Project Name',
  description: 'What it does...',
  technologies: ['Tech1', 'Tech2'],
  link: 'https://github.com/your-link'
}
```

### Edit Experience
**File:** `src/components/Experience.jsx`

```jsx
const experiences = [
  {
    id: 1,
    company: 'Tata Consultancy Services (TCS)',
    position: 'Low Code Developer',
    startDate: 'Dec 2024',
    endDate: 'Present',
    description: 'Developing enterprise applications...'
  },
  // Add more jobs...
]
```

### Edit Education
**File:** `src/components/Education.jsx`

```jsx
const education = [
  {
    id: 1,
    degree: 'Master of Computer Applications (MCA)',
    field: 'Computer Applications',
    school: 'University Name',
    year: '2025 - Expected May 2027',
    details: 'Course details here...'
  },
  // Add more education entries...
]
```

### Edit Contact Info
**File:** `src/components/Contact.jsx`

```jsx
// Update these links:
<a href="mailto:boobalangs143@gmail.com" className="contact-link">📧 Email</a>
<a href="tel:+918526718510" className="contact-link">📱 Phone</a>
<a href="https://www.linkedin.com/in/boobalan-gs/" className="contact-link">💼 LinkedIn</a>
<a href="https://github.com/Boobalan1704/" className="contact-link">🐙 GitHub</a>

// Change to your info:
<a href="mailto:your-email@gmail.com">📧 Email</a>
<a href="tel:+91XXXXXXXXXX">📱 Phone</a>
<a href="https://www.linkedin.com/in/your-profile/">💼 LinkedIn</a>
<a href="https://github.com/your-username/">🐙 GitHub</a>
```

---

## 2️⃣ UPDATE IMAGES & MEDIA

### Add Profile Picture
**File:** `src/components/Hero.jsx`

```jsx
// Image path (already set up):
<img src="/src/assets/BoobalanProfile.jpg" alt="Boobalan Somasundharam" className="profile-image" />

// To change image file name:
<img src="/src/assets/YourImage.jpg" alt="Your Name" className="profile-image" />
```

**Add image file to:** `src/assets/BoobalanProfile.jpg`

### Add Certificates
**File:** `src/components/Certifications.jsx`

```jsx
const certificationsData = [
  {
    id: 1,
    category: 'OutSystems Professional Certifications',
    description: 'Associate Level Certifications',
    certificates: [
      {
        title: 'OutSystems Associate Level - ODC',
        image: '/src/assets/certifications/Boobalan S OutSystems Certificate.jpg',
        downloadable: false
      }
    ]
  }
]

// To add new certificate:
{
  title: 'Your Certificate Name',
  image: '/src/assets/certifications/your-file.jpg',  // Add image file here
  downloadable: false
}

// To add new category:
{
  id: 7,
  category: 'Your Category',
  description: 'Your description',
  certificates: [
    {
      title: 'Cert title',
      image: '/src/assets/certifications/file.jpg',
      downloadable: false
    }
  ]
}
```

**Add image files to:** `src/assets/certifications/`

### Add Resume
**File:** `src/components/Certifications.jsx` (Line ~67)

```jsx
<a href="/public/documents/Resume.pdf" download className="resume-download-btn">
  Download PDF
</a>

// To change file name:
<a href="/public/documents/YourResume.pdf" download>
  Download PDF
</a>
```

**Add PDF file to:** `public/documents/Resume.pdf`

---

## 3️⃣ UPDATE COLORS & THEME

### Change Theme Colors
**File:** `src/index.css`

```css
/* Light Mode Colors */
:root {
  --bg-primary: #ffffff;          /* Background color */
  --bg-secondary: #f3f4f6;        /* Secondary background */
  --text-primary: #0d1b2a;        /* Main text */
  --text-secondary: #6b7280;      /* Muted text */
  --primary-color: #2563eb;       /* Primary button/accent (BLUE) */
  --accent-color: #f97316;        /* Secondary accent (ORANGE) */
}

/* Dark Mode Colors */
:root.dark {
  --bg-primary: #000000;          /* Background color */
  --bg-secondary: #1a1a1a;        /* Secondary background */
  --text-primary: #ffffff;        /* Main text */
  --text-secondary: #d1d5db;      /* Muted text */
  --primary-color: #ff2400;       /* Primary button/accent (RED - Spiderman) */
  --accent-color: #0099ff;        /* Secondary accent (CYAN) */
}
```

### Example Color Changes:

**For Spiderman Dark Theme:**
```css
:root.dark {
  --primary-color: #ff2400;    /* Red */
  --accent-color: #0099ff;     /* Cyan */
}
```

**For Custom Theme (Purple & Gold):**
```css
:root {
  --primary-color: #7c3aed;    /* Purple */
  --accent-color: #f59e0b;     /* Gold */
}
```

---

## 4️⃣ UPDATE HERO SECTION

**File:** `src/components/Hero.jsx`

```jsx
// Update these three lines:
<h1 className="hero-title">BOOBALAN SOMASUNDHARAM</h1>
<p className="hero-subtitle">Software Developer | AI & Machine Learning Graduate</p>
<p className="hero-description">
  Low Code Application Developer | REST APIs & Integration Expert | Selenium Automation Testing
</p>

// Change to your info:
<h1 className="hero-title">YOUR NAME</h1>
<p className="hero-subtitle">Your Title | Your Specialty</p>
<p className="hero-description">Your description here</p>

// Button links stay as is or change href:
<a href="#contact" className="btn btn-primary">Get In Touch</a>
<a href="#projects" className="btn btn-secondary">View My Work</a>
```

---

## 5️⃣ UPDATE STYLING

### Change Button Hover Effect
**File:** `src/components/[Component].css`

```css
.button:hover {
  transform: scale(1.05);          /* Change 1.05 to 1.1 for bigger, 1.02 for subtle */
  transition: all 0.3s ease;       /* Change 0.3s to 0.5s for slower */
  box-shadow: 0 5px 15px rgba(37, 99, 235, 0.4);
}
```

### Change Animation Speed
**File:** `src/index.css`

```css
/* Fade in animation */
.section {
  animation: fadeInUp 1s ease;    /* Change 1s to 0.5s (faster) or 2s (slower) */
}
```

### Change Border Radius (Corner Roundness)
**File:** Any component CSS

```css
.card {
  border-radius: 12px;    /* Change to: 0 = square, 20 = very round */
}
```

### Change Box Shadow (Depth Effect)
**File:** Any component CSS

```css
.card {
  box-shadow: 0 5px 20px rgba(37, 99, 235, 0.1);
  
  /* Change to:
     0 = no shadow
     0 10px 30px = larger, deeper shadow
     rgba(37, 99, 235, 0.3) = stronger shadow
  */
}
```

---

## 6️⃣ ADD NEW SECTION (Advanced)

### Example: Add a New Section
**Step 1:** Create new component file
**File:** `src/components/NewSection.jsx`

```jsx
import './NewSection.css'

export default function NewSection() {
  return (
    <section id="newsection" className="newsection">
      <div className="newsection-container">
        <h2 className="section-title">Your Section Title</h2>
        <p>Your content here</p>
      </div>
    </section>
  )
}
```

**Step 2:** Create CSS file
**File:** `src/components/NewSection.css`

```css
.newsection {
  padding: 6rem 2rem;
  background: var(--bg-primary);
}

.newsection-container {
  max-width: 1200px;
  margin: 0 auto;
}
```

**Step 3:** Import in App.jsx
**File:** `src/App.jsx`

```jsx
import NewSection from './components/NewSection'

function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <Hero />
      {/* ... other components ... */}
      <NewSection />     {/* Add this line */}
      <Contact />
    </ThemeProvider>
  )
}
```

**Step 4:** Add Navigation Link
**File:** `src/components/Navbar.jsx`

```jsx
<a href="#newsection" onClick={handleNavClick}>New Section</a>
```

---

## 🎯 MOST COMMON EDITS

### 1. Change Your Name
**File:** `src/components/Hero.jsx` (Line 8)
```jsx
<h1 className="hero-title">YOUR NAME HERE</h1>
```

### 2. Change Email
**File:** `src/components/Contact.jsx`
```jsx
<a href="mailto:your-email@gmail.com">📧 Email</a>
```

### 3. Change Phone
**File:** `src/components/Contact.jsx`
```jsx
<a href="tel:+91XXXXXXXXXX">📱 Phone</a>
```

### 4. Change LinkedIn
**File:** `src/components/Contact.jsx`
```jsx
<a href="https://www.linkedin.com/in/your-username/">💼 LinkedIn</a>
```

### 5. Change GitHub
**File:** `src/components/Contact.jsx`
```jsx
<a href="https://github.com/your-username/">🐙 GitHub</a>
```

### 6. Add New Skill
**File:** `src/components/Skills.jsx`
```jsx
'Your Category': ['Skill 1', 'Skill 2', 'Skill 3', 'NEW SKILL HERE'],
```

### 7. Add New Project
**File:** `src/components/Projects.jsx`
```jsx
{
  id: 5,
  title: 'Your Project',
  description: 'What it does',
  technologies: ['React', 'Node.js'],
  link: 'https://github.com/link'
}
```

---

**For more detailed instructions, see SETUP_INSTRUCTIONS.md** 📖
