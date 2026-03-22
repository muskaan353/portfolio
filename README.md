# Muskaan Singh - Personal Portfolio Website

A modern, fully responsive personal portfolio website built with React, Tailwind CSS, and Framer Motion. Featuring smooth animations, dark mode toggle, and a beautiful UI design.

## 🌟 Features

- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Dark Mode Toggle** - Switch between light and dark themes with one click
- **Smooth Animations** - Beautiful scroll animations and hover effects using Framer Motion
- **Typing Animation** - Dynamic typing effect in the hero section
- **Smooth Navigation** - Fixed navbar with smooth scrolling to sections
- **Modern UI** - Gradient colors, glassmorphism effects, and clean design
- **Component-Based Architecture** - Well-organized, reusable React components
- **Contact Form** - Functional contact form with validation
- **SEO Friendly** - Optimized for search engines

## 📋 Sections

1. **Navbar** - Fixed navigation with smooth scrolling and theme toggle
2. **Hero Section** - Eye-catching introduction with typing animation and CTA buttons
3. **About Me** - Personal introduction, education, and career goals
4. **Skills** - Programming languages, web technologies, and tools with progress bars
5. **Projects** - Showcase of 6 projects with descriptions and links
6. **Experience** - Internships, achievements, and certifications
7. **Contact** - Contact information and functional contact form
8. **Footer** - Social links and copyright information

## 🛠️ Tech Stack

- **React 18** - UI library with functional components and hooks
- **Vite** - Next-generation frontend build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **React Icons** - Icon library
- **React Intersection Observer** - For scroll reveal animations

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── assets/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 📦 Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code (if ESLint is configured)
npm run lint
```

## 🎨 Customization

### Change Personal Information
Update the following components with your information:
- **Navbar.jsx** - Navigation menu
- **Hero.jsx** - Name, tagline, and social links
- **About.jsx** - Personal introduction and education
- **Skills.jsx** - Your skills and proficiency levels
- **Projects.jsx** - Your projects with descriptions
- **Experience.jsx** - Work experience and achievements
- **Contact.jsx** - Contact information
- **Footer.jsx** - Social links and footer content

### Change Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      primary: "#6366f1",
      secondary: "#ec4899",
    },
  },
},
```

### Change Fonts
Modify the font configuration in `tailwind.config.js`:
```javascript
fontFamily: {
  sans: ["'Your Font'", "sans-serif"],
},
```

## 🌙 Dark Mode

Dark mode is automatically applied based on system preferences and can be toggled using the theme button in the navbar. Preferences are saved in localStorage.

## 📱 Responsive Breakpoints

- **Mobile** - up to 640px
- **Tablet** - 641px to 1024px
- **Desktop** - 1025px and above

## 🔗 Links Setup

To make social links work, update the URLs in the components:
- **Navbar.jsx** - Navigation links
- **Hero.jsx** - GitHub and LinkedIn links
- **Contact.jsx** - Social media links
- **Footer.jsx** - Social and quick links

Replace:
- `https://github.com` with your GitHub profile
- `https://linkedin.com` with your LinkedIn profile
- `muskaan@example.com` with your email

## 📄 Resume Download

To enable resume download, place your resume file in the `public` folder and update the download link in the Hero section.

## 🎯 Performance

- Optimized with Vite's fast HMR
- Code splitting for better load times
- Lazy loading for images and components
- Smooth animations without performance degradation

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📝 License

This project is open source and available for personal use.

## 👤 Author

**Muskaan Singh**
- Portfolio: [Your Portfolio Link]
- Email: muskaan@example.com
- GitHub: [@YourGitHub]
- LinkedIn: [Your LinkedIn]

## 🙏 Acknowledgments

- Framer Motion for beautiful animations
- Tailwind CSS for utility-first styling
- Vite for fast development experience
- React community for amazing libraries

## 📞 Support

If you have any questions or need help, feel free to reach out!

---

**Made with ❤️ by Muskaan Singh**

Happy coding! 🚀
