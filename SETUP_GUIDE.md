# Portfolio Setup & Deployment Guide

## 🚀 Quick Start

Your portfolio website is now ready! Follow these steps to get started:

### Step 1: Run Development Server
```bash
npm run dev
```
Your portfolio will be available at `http://localhost:5173/`

### Step 2: Customize Content

Edit the components in `src/components/` to add your personal information:

#### Hero Section (`src/components/Hero.jsx`)
- Change the typing animation text
- Update GitHub and LinkedIn URLs
- Modify the intro paragraph

#### About Section (`src/components/About.jsx`)
- Add your education details
- Update career goals
- Modify statistics

#### Skills Section (`src/components/Skills.jsx`)
- Update skill names and proficiency levels
- Adjust the progress percentages

#### Projects Section (`src/components/Projects.jsx`)
- Replace project titles and descriptions
- Update GitHub and live demo links
- Modify technologies used

#### Experience Section (`src/components/Experience.jsx`)
- Add your internships and certifications
- Update dates and descriptions
- Modify achievements

#### Contact Section (`src/components/Contact.jsx`)
- Update email and phone number
- Add social media links
- Customize contact information

#### Footer (`src/components/Footer.jsx`)
- Update social media links
- Customize footer text

### Step 3: Build for Production
```bash
npm run build
```

This creates an optimized `dist/` folder ready for deployment.

### Step 4: Preview Production Build
```bash
npm run preview
```

## 📦 Deployment Options

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

### Option 3: GitHub Pages
1. Push your project to GitHub
2. Update `vite.config.js`:
```javascript
export default {
  base: '/your-repo-name/',
  plugins: [react()],
}
```
3. Add deployment scripts to `package.json`:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```
4. Deploy: `npm run deploy`

### Option 4: Traditional Hosting
1. Run `npm run build`
2. Upload the `dist/` folder to your hosting provider
3. Configure your server to serve `index.html` for all routes

## 🎨 Customization Tips

### Change Color Scheme
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: "#your-color",
      secondary: "#your-color",
    },
  },
}
```

### Update Animations
- Edit animation speeds in component files (e.g., `transition={{ duration: 0.8 }}`)
- Modify `src/index.css` for custom animations

### Add Sections
1. Create a new component in `src/components/`
2. Import it in `src/App.jsx`
3. Add it to the JSX

### Update Fonts
In `tailwind.config.js`, change the font family configuration.

## 🔧 Important Files

- `src/App.jsx` - Main app component and dark mode logic
- `src/components/` - All section components
- `src/index.css` - Global styles and animations
- `tailwind.config.js` - Tailwind CSS configuration
- `vite.config.js` - Vite configuration
- `package.json` - Project dependencies

## 📱 Testing Responsiveness

1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test on different screen sizes

## ✅ Before Going Live

- [ ] Update all personal information
- [ ] Check all links work correctly
- [ ] Test on mobile devices
- [ ] Verify dark mode toggle
- [ ] Check form submission
- [ ] Test smooth scrolling
- [ ] Verify animations load properly
- [ ] Update favicon (if needed)

## 🐛 Troubleshooting

### Port 5173 Already in Use
```bash
npm run dev -- --port 3000
```

### Build Issues
1. Clear node_modules: `rm -r node_modules`
2. Reinstall: `npm install`
3. Try building again: `npm run build`

### Styles Not Loading
- Check that Tailwind CSS is installed: `npm list tailwindcss`
- Verify `tailwind.config.js` is in the root directory
- Check that `index.css` is imported in `main.jsx`

## 📚 Resources

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [React Icons](https://react-icons.github.io/react-icons/)
- [Vite Docs](https://vitejs.dev/)
- [React Docs](https://react.dev/)

## 🎓 Learning

This portfolio uses:
- **React Hooks** - useState, useEffect, useInView
- **Framer Motion** - Animations and interactions
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library
- **Responsive Design** - Mobile-first approach

## 🚀 Next Steps

1. Deploy your portfolio
2. Share it with recruiters and employers
3. Keep updating with new projects and achievements
4. Monitor analytics to improve

---

**Happy coding! Your portfolio is ready to impress! 🎉**
