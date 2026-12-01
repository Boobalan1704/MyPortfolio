# 📸 Portfolio Media & Content Setup Guide

This guide explains how to add images, certificates, resume, and update your portfolio content.

---

## 🗂️ Folder Structure

```
Portfolio/
├── src/
│   ├── assets/                    ← Profile and project images
│   │   └── certifications/        ← Certificate images
│   ├── components/                ← React components
│   │   ├── Hero.jsx
│   │   ├── Certifications.jsx
│   │   └── [other components]
│   ├── context/
│   │   └── ThemeContext.jsx       ← Theme settings
│   └── index.css                  ← Global theme colors
├── public/
│   └── documents/                 ← Resume PDF file
└── [other config files]
```

---

## 📷 ADDING PROFILE IMAGE (Hero Section)

### Image Requirements:
- **File Name:** `BoobalanProfile.jpg`
- **Location:** `src/assets/`
- **Recommended Size:** 400x500px (portrait)
- **Format:** JPG or PNG
- **File Path Once Added:** `src/assets/BoobalanProfile.jpg`

### Steps:

1. **Add Image File:**
   - Place your profile photo as `BoobalanProfile.jpg` in the `src/assets/` folder
   - The image displays on the left side of the Hero section on desktop (full width on mobile)

2. **Code Location:**
   - File: `src/components/Hero.jsx` (Line 8)
   ```jsx
   <img src="/src/assets/BoobalanProfile.jpg" alt="Boobalan Somasundharam" className="profile-image" />
   ```

3. **Styling Location:**
   - File: `src/components/Hero.css`
   - Image styling includes:
     - Size: 300px × 300px
     - Border: 3px solid color (red in dark mode, blue in light mode)
     - Floating animation (moves up/down continuously)
     - Scale on hover (grows 5%)

4. **To Change Image Size:**
   - Open `src/components/Hero.css`
   - Find `.profile-image` class
   - Change `width: 300px;` and `height: 300px;` to desired size
   - Update `@media (max-width: 768px)` mobile size similarly

---

## 🏆 ADDING CERTIFICATE IMAGES

### Image Requirements:
- **Location:** `src/assets/certifications/`
- **Recommended Size:** 800×600px or larger
- **Format:** JPG or PNG
- **File Names (Must Match Exactly):**

```
1. Boobalan S OutSystems Certificate.jpg
   └─ OutSystems Professional Certifications (2 certs use same image)

2. DBMS certificate.jpg
   └─ Database Management

3. IBM DV0151EN Certificate _ Cognitive Class.jpg
   └─ IBM Data Visualization

4. IBM Data Visualization Using R Certification.jpg
   └─ IBM Data Visualization

5. IBM Data Visualization Using R Badge.jpg
   └─ IBM Data Visualization

6. Boobalan S_Intern Certificate.jpg
   └─ Machine Learning Internship

7. Ml Algorithm Great learning.jpg
   └─ Machine Learning Courses

8. Ml Application Great learning.jpg
   └─ Machine Learning Courses

9. Youth Leadership-2023.jpg
   └─ Leadership Program
```

### Steps:

1. **Add Certificate Images:**
   - Place all certificate image files in `src/assets/certifications/`
   - Ensure file names match EXACTLY (case-sensitive)

2. **Code Location:**
   - File: `src/components/Certifications.jsx`
   - Lines 8-70 contain the `certificationsData` array
   - Each certificate object has an `image` property with the file path

3. **To Add New Certificates:**

   **Option A: Add to Existing Category**
   ```jsx
   // In src/components/Certifications.jsx
   // Find the category you want to add to, example:
   certificates: [
     {
       title: 'Existing cert',
       image: '/src/assets/certifications/existing.jpg',
       downloadable: false
     },
     {
       title: 'Your New Certificate Name',          // ← Change this
       image: '/src/assets/certifications/yourfile.jpg',  // ← Change this
       downloadable: false
     }
   ]
   ```

   **Option B: Create New Category**
   ```jsx
   // Add new object to certificationsData array:
   {
     id: 7,                                    // ← Increment ID
     category: 'Your Category Name',           // ← Change this
     description: 'Short description',         // ← Change this
     certificates: [
       {
         title: 'Certificate Title',
         image: '/src/assets/certifications/filename.jpg',
         downloadable: false
       }
     ]
   }
   ```

4. **If Certificate Image Not Found:**
   - A placeholder gray box appears automatically
   - Check the file path in code matches file name exactly
   - Ensure file is in `src/assets/certifications/` folder

---

## 📥 ADDING RESUME (Download)

### File Requirements:
- **File Name:** `Resume.pdf`
- **Location:** `public/documents/`
- **Format:** PDF only
- **Note:** Only resume is downloadable, certificates are view-only

### Steps:

1. **Add Resume File:**
   - Save your resume as `Resume.pdf`
   - Place it in `public/documents/` folder

2. **Code Location:**
   - File: `src/components/Certifications.jsx`
   - Line 67 (in resume-download-btn):
   ```jsx
   <a href="/public/documents/Resume.pdf" download className="resume-download-btn">
   ```

3. **To Change Resume File Name:**
   - Update the `href` path in the code above
   - Example: `href="/public/documents/MyResume.pdf"`

---

## 🎨 UPDATING CONTENT & COLORS

### 1. Change Theme Colors

**Dark Mode (Spiderman Theme):**
- **Background:** Black `#000000`
- **Primary Red:** `#ff2400`
- **Accent Cyan:** `#0099ff`

**Light Mode:**
- **Background:** White `#ffffff`
- **Primary Blue:** `#2563eb`
- **Accent Orange:** `#f97316`

**File:** `src/index.css` (Lines 3-22)
```css
:root {
  --bg-primary: #ffffff;
  --bg-secondary: #f3f4f6;
  --text-primary: #0d1b2a;
  --text-secondary: #6b7280;
  --primary-color: #2563eb;
  --accent-color: #f97316;
}

:root.dark {
  --bg-primary: #000000;
  --bg-secondary: #1a1a1a;
  --text-primary: #ffffff;
  --text-secondary: #d1d5db;
  --primary-color: #ff2400;
  --accent-color: #0099ff;
}
```

Simply change the hex color values (e.g., `#2563eb` → `#your-color`)

### 2. Update About Section Content

**File:** `src/components/About.jsx`
- Lines 6-15: Update the three paragraphs with your background
- Lines 18-30: Update the three stat boxes (Years Experience, Certifications, Rank)

### 3. Update Skills

**File:** `src/components/Skills.jsx`
- Lines 3-29: Modify the `skills` object
- Add or remove skill categories
- Add or remove individual skills in each category

**Example:**
```jsx
const skills = {
  'Your Category': ['Skill 1', 'Skill 2', 'Skill 3'],
  // Add more categories...
}
```

### 4. Update Projects

**File:** `src/components/Projects.jsx`
- Lines 3-42: Modify the `projects` array
- Change `title`, `description`, `technologies`, and `link`

**Example:**
```jsx
const projects = [
  {
    id: 1,
    title: 'Project Title',
    description: 'What it does',
    technologies: ['React', 'Node.js'],
    link: 'https://github.com/your-link'
  },
  // Add more projects...
]
```

### 5. Update Experience

**File:** `src/components/Experience.jsx`
- Lines 3-34: Modify the `experiences` array
- Change company name, position, dates, and description

### 6. Update Education

**File:** `src/components/Education.jsx`
- Lines 3-31: Modify the `education` array
- Change degree, school, year, and details

### 7. Update Contact Info

**File:** `src/components/Contact.jsx`
- Lines 13-27: Update email, phone, LinkedIn, GitHub links
- Lines 29-45: Update form behavior (currently just alerts on submit)

**Example Contact Links:**
```jsx
<a href="mailto:your-email@example.com" className="contact-link">📧 Email</a>
<a href="tel:+91xxxxxxxxxx" className="contact-link">📱 Phone</a>
```

---

## 🎬 ANIMATION & STYLING CUSTOMIZATION

### 1. Change Animation Speed

**File:** `src/index.css`

**Fade In Animation (appear on scroll):**
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.component {
  animation: fadeInUp 1s ease;  /* Change 1s to your speed: 0.5s, 2s, etc. */
}
```

### 2. Change Hover Effects

**File:** Each component's `.css` file
```css
.button:hover {
  transform: scale(1.05);        /* Change scale: 1.1 = bigger, 1.02 = subtle */
  transition: all 0.3s ease;     /* Change 0.3s to your speed */
}
```

### 3. Adjust Border Radius (Corner Roundness)

```css
border-radius: 12px;  /* Change value: 0 = square, 20 = very round */
```

---

## 📝 HERO SECTION QUICK EDITS

**File:** `src/components/Hero.jsx`

```jsx
<h1 className="hero-title">BOOBALAN SOMASUNDHARAM</h1>
<!-- Change to your name -->

<p className="hero-subtitle">Software Developer | AI & Machine Learning Graduate</p>
<!-- Change subtitle -->

<p className="hero-description">
  Low Code Application Developer | REST APIs & Integration Expert | Selenium Automation Testing
</p>
<!-- Change description -->
```

---

## 🔗 COMPONENT FILE PATHS

For quick reference, here are all components:

| Section | File | Content |
|---------|------|---------|
| Header/Navigation | `src/components/Navbar.jsx` | Nav links, theme toggle |
| Hero/Banner | `src/components/Hero.jsx` | **Includes profile image** |
| About | `src/components/About.jsx` | Background, stats |
| Skills | `src/components/Skills.jsx` | Skill categories |
| Projects | `src/components/Projects.jsx` | Project showcase |
| Experience | `src/components/Experience.jsx` | Job timeline |
| Education | `src/components/Education.jsx` | Degrees, link to certs |
| **Certifications** | `src/components/Certifications.jsx` | **Certificate showcase, Resume download** |
| Contact | `src/components/Contact.jsx` | Contact form, links |

---

## 🚀 WORKFLOW FOR UPDATING

### To Update Text Content:
1. Open the relevant component file (e.g., `About.jsx`)
2. Find the data object at the top of the file
3. Change the text in strings
4. Save file
5. Portfolio updates automatically

### To Add Images:
1. Place image in appropriate folder:
   - Profile: `src/assets/`
   - Certificates: `src/assets/certifications/`
   - Resume: `public/documents/`
2. Ensure file name matches code exactly
3. Save image
4. Portfolio updates automatically

### To Change Colors:
1. Open `src/index.css`
2. Find `:root` or `:root.dark` section
3. Change hex color values
4. Save file
5. All components update automatically (uses CSS variables)

---

## ⚠️ IMPORTANT NOTES

1. **File Names are Case-Sensitive:**
   - `MyImage.jpg` ≠ `myimage.jpg`
   - Ensure file names match exactly in code

2. **Folder Paths:**
   - Always use `/src/assets/` for images (starts with `/`)
   - Never use `./` or `../` for image paths

3. **Image Format:**
   - JPG and PNG supported
   - Keep file size under 2MB for fast loading

4. **Certificate Images:**
   - Optional: If certificate image missing, gray placeholder appears
   - No errors in console, just a placeholder

5. **Resume Download:**
   - Only `.pdf` files work with download button
   - Must be in `public/documents/` folder

---

## ✅ CHECKLIST FOR SETUP

- [ ] Add profile image to `src/assets/BoobalanProfile.jpg`
- [ ] Add certificate images to `src/assets/certifications/`
- [ ] Add resume to `public/documents/Resume.pdf`
- [ ] Update About section with your background
- [ ] Update Skills with your technical skills
- [ ] Update Projects with your work
- [ ] Update Experience with your job history
- [ ] Update Education section
- [ ] Update Contact information
- [ ] Test theme toggle (light/dark mode)
- [ ] Test all navigation links
- [ ] Test resume download

---

## 🆘 TROUBLESHOOTING

### Images Not Showing:
- Check file path matches exactly in code
- Ensure file is in correct folder
- Verify file extension (.jpg, .png)
- Hard refresh browser (Ctrl+Shift+R)

### Resume Won't Download:
- Ensure file is named `Resume.pdf` (exact case)
- File must be in `public/documents/` folder
- Supported format: PDF only

### Colors Not Changing:
- Edit `src/index.css` (not component CSS files)
- Update both `:root` and `:root.dark` sections
- Save and refresh browser

### Navigation Links Not Working:
- Check component has `id="sectionName"` attribute
- Verify navbar link has matching `href="#sectionName"`
- Example: `<a href="#certifications">` ↔ `<section id="certifications">`

---

**Happy editing! Your portfolio is fully customizable. 🚀**
