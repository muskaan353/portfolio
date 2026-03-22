# Quick Customization Reference

Quick guide to customize your portfolio without diving into code details.

## 🎯 Most Important Changes

### 1. Update Your Name
**File**: `src/components/Hero.jsx` (Line ~46)
```jsx
// Change this:
Muskaan Singh

// To your name:
Your Name
```

### 2. Update Tagline/Bio
**File**: `src/components/Hero.jsx` (Line ~54)
```jsx
// Change typing text from:
"Full Stack Developer | React Enthusiast | Problem Solver"

// To your tagline:
"Your Profession | Your Skills | Your Focus"
```

### 3. Update GitHub & LinkedIn
**File**: `src/components/Hero.jsx` (Lines ~90-95)
```jsx
// Change GitHub link:
href="https://github.com"
→ href="https://github.com/yourusername"

// Change LinkedIn link:
href="https://linkedin.com"
→ href="https://linkedin.com/in/yourprofile"
```

---

## 📝 Content Updates

### About Section
**File**: `src/components/About.jsx`

```jsx
// Update introduction (Lines 46-50)
"I'm passionate about building beautiful and responsive web applications..."
→ "Your personal bio here..."

// Update education (Lines 58-61)
"B.Tech in Computer Science"
→ "Your Degree"
"University Name"
→ "Your University"

// Update career goals (Lines 68-70)
"I aspire to become a skilled full-stack developer..."
→ "Your career goals..."
```

### Skills Section
**File**: `src/components/Skills.jsx`

Update skill names and levels (Lines 21-38):
```jsx
{ name: 'JavaScript', level: 85, ... }
→ { name: 'Your Skill', level: 90, ... }
```

Levels 0-100:
- 90-100: Expert
- 75-89: Proficient
- 60-74: Intermediate
- < 60: Beginner

### Projects
**File**: `src/components/Projects.jsx`

For each project (Lines 12-45):
```jsx
{
  id: 1,
  title: 'Your Project Name',
  description: 'Your project description',
  technologies: ['Tech1', 'Tech2', 'Tech3'],
  github: 'https://github.com/yourrepo',
  live: 'https://your-project-demo.com',
  image: 'bg-gradient-to-br from-blue-400 to-blue-600',
}
```

### Experience
**File**: `src/components/Experience.jsx`

Update experiences (Lines 12-37):
```jsx
{
  icon: FaBriefcase,
  title: 'Your Job Title',
  company: 'Company Name',
  period: 'Jun 2023 - Aug 2023',
  description: 'What you did...',
  color: 'from-blue-500 to-blue-600',
}
```

### Contact Info
**File**: `src/components/Contact.jsx`

Update contact details (Lines 51-65):
```jsx
{
  icon: FaEnvelope,
  label: 'Email',
  value: 'your.email@example.com',
  href: 'mailto:your.email@example.com',
}
```

---

## 🎨 Styling Changes

### Change Primary Color
**File**: `tailwind.config.js` (Lines 7-10)

Current:
```javascript
colors: {
  primary: "#6366f1",    // Indigo
  secondary: "#ec4899",  // Pink
}
```

Popular color codes:
- Blue: `#3b82f6`
- Green: `#10b981`
- Purple: `#a855f7`
- Red: `#ef4444`
- Orange: `#f97316`

### Change Fonts
**File**: `tailwind.config.js` (Lines 11-13)

Current:
```javascript
fontFamily: {
  sans: ["'Segoe UI'", "Tahoma", "Geneva", "Verdana", "sans-serif"],
}
```

Import Google Font and add to Tailwind:
```javascript
// Add to index.css first:
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap');

// Then in tailwind.config.js:
fontFamily: {
  sans: ["'Poppins'", "sans-serif"],
}
```

---

## 🌙 Dark Mode

The website automatically detects system preference. Users can toggle with the button in the navbar. Theme preference is saved to localStorage.

**Files affected**:
- `src/App.jsx` - Theme toggle logic
- All component files - Dark mode styles with `dark:` prefix

---

## 📱 Responsive Breakpoints

Currently configured breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px  
- **Desktop**: > 1024px

Adjust in component files using Tailwind classes:
```jsx
<div className="text-2xl md:text-4xl lg:text-6xl">
  Mobile: 2xl, Tablet: 4xl, Desktop: 6xl
</div>
```

---

## 🔗 External Links

Replace all placeholder links:

### Social Media
- GitHub: `https://github.com/yourusername`
- LinkedIn: `https://linkedin.com/in/yourprofile`
- Twitter: `https://twitter.com/yourusername`
- Email: `mailto:your.email@example.com`

### Resume/CV
Add to `public` folder, then link in Hero section:
```jsx
href="/resume.pdf"
```

---

## ⚡ Animations

### Change Animation Speed
In component files, modify `duration` values:

Slow (1s):
```jsx
transition={{ duration: 1 }}
```

Normal (0.8s) - Default:
```jsx
transition={{ duration: 0.8 }}
```

Fast (0.3s):
```jsx
transition={{ duration: 0.3 }}
```

### Disable Animations
Remove or comment out `motion` components:
```jsx
// Instead of:
<motion.div animate={{ ... }} />

// Use:
<div />
```

---

## 📊 Statistics (About Section)

**File**: `src/components/About.jsx` (Lines 76-95)

Update the stats cards:
```jsx
<h4 className="text-4xl font-bold mb-2">10+</h4>
<p className="text-indigo-100">Projects Completed</p>
```

Change numbers and labels to your actual data.

---

## 🎯 Form Submission

Currently the contact form displays a success message but doesn't send emails. To enable email:

### Option 1: EmailJS
1. Sign up at [emailjs.com](https://emailjs.com)
2. Get your service ID, template ID, public key
3. Update Contact.jsx with EmailJS integration

### Option 2: Formspree
1. Visit [formspree.io](https://formspree.io)
2. Get form endpoint
3. Update form action to endpoint

### Option 3: Netlify Forms
1. Deploy to Netlify
2. Add `netlify` attribute to form
3. Form submissions auto-saved

---

## 📸 Adding Images/Avatar

1. Add image to `public` or `src/assets`
2. Import in component:
```jsx
import profileImage from '../assets/profile.jpg'
```

3. Use in JSX:
```jsx
<img src={profileImage} alt="Profile" />
```

---

## 🚀 Performance Tips

1. **Compress images** - Use TinyPNG
2. **Lazy load images** - Use `loading="lazy"`
3. **Code splitting** - Already handled by Vite
4. **Tree shaking** - Production build removes unused code

---

## 🔍 SEO Improvements

### Add Meta Tags
**File**: `index.html`

```html
<meta name="description" content="Your portfolio description">
<meta name="keywords" content="your, keywords, here">
<meta name="author" content="Your Name">
<meta property="og:title" content="Your Portfolio">
<meta property="og:description" content="Description">
```

### Favicon
Place `favicon.ico` in `public` folder. Vite will automatically include it.

---

## 🧪 Testing Checklist

- [ ] All links work (GitHub, LinkedIn, email)
- [ ] Form submits successfully
- [ ] Dark mode toggles properly
- [ ] Navigation scrolls smoothly
- [ ] Mobile menu opens/closes
- [ ] Animations play smoothly
- [ ] All images load correctly
- [ ] No console errors
- [ ] Fast load times

---

## 💾 Before Deploying

1. ✅ Run `npm run build` - Check for errors
2. ✅ Run `npm run preview` - Test production build
3. ✅ Update all personal information
4. ✅ Test on mobile devices
5. ✅ Check all links work
6. ✅ Update favicon
7. ✅ Add analytics (optional)
8. ✅ Test form submission

---

## 📞 File Quick Reference

| Component | Purpose | File Path |
|-----------|---------|-----------|
| Navigation | Top menu & theme | `src/components/Navbar.jsx` |
| Hero | Main intro section | `src/components/Hero.jsx` |
| About | Bio & education | `src/components/About.jsx` |
| Skills | Skill showcase | `src/components/Skills.jsx` |
| Projects | Project showcase | `src/components/Projects.jsx` |
| Experience | Work experience | `src/components/Experience.jsx` |
| Contact | Contact form | `src/components/Contact.jsx` |
| Footer | Bottom section | `src/components/Footer.jsx` |
| Styles | Global CSS | `src/index.css` |
| Config | Tailwind setup | `tailwind.config.js` |

---

**Happy customizing! 🎉**
