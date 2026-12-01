# Boobalan Somasundharam - Portfolio

A modern, responsive portfolio website built with React, Vite, and featuring a stunning Spiderman-themed dark mode with red and blue color scheme.

## Features

✨ **Spiderman Dark Mode Theme** - Black background with vibrant red (#ff2400) and blue (#0099ff) accent colors
🎨 **Modern Design** - Clean, professional layout with smooth animations and transitions
📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile devices
🌓 **Dark/Light Mode Toggle** - Easy theme switching with localStorage persistence
⚡ **Built with Vite** - Lightning-fast development and build experience
🎭 **Smooth Animations** - Beautiful background effects and hover interactions

## Sections

- **Hero** - Eye-catching introduction with prominent CTA buttons
- **About** - Professional background and key statistics
- **Skills** - Organized skill categories with visual hierarchy
- **Projects** - Portfolio of completed projects with technologies
- **Experience** - Timeline view of professional work experience
- **Education** - Academic qualifications and certifications
- **Contact** - Easy ways to get in touch

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Clone or download the project
cd "Boobalan - Portfolio"

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Customization

### Updating GitHub Profile Picture
In `src/components/Navbar.jsx`, replace `YOUR_GITHUB_ID` with your actual GitHub username in the avatar URL:
```javascript
<img src="https://avatars.githubusercontent.com/u/YOUR_GITHUB_ID?v=4" alt="BS" className="logo-avatar" />
```

### Spiderman Theme Colors
The theme colors are defined in `src/index.css` under the `.dark` root selector:
- **Primary Color**: `#ff2400` (Spiderman Red)
- **Accent Color**: `#0099ff` (Spiderman Blue)
- **Background**: Pure black `#000000`

## Project Structure

```
src/
├── components/        # React components for each section
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Experience.jsx
│   ├── Education.jsx
│   └── Contact.jsx
├── context/          # Theme context provider
│   └── ThemeContext.jsx
├── App.jsx
├── App.css
├── index.css         # Global styles and theme variables
└── main.jsx
```

## Technologies Used

- React 18
- Vite
- CSS3 (Grid, Flexbox, Animations)
- JavaScript (ES6+)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

**Created with ❤️ by Boobalan Somasundharam - Software Developer | AI & ML Graduate**
