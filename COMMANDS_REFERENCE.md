# Common Commands & Scripts

Quick reference for all commands to run your portfolio project.

## 🚀 Essential Commands

### Start Development Server
```bash
npm run dev
```
- Starts local development server
- Available at: `http://localhost:5173`
- Hot reload enabled (changes update instantly)
- Runs until you press Ctrl+C

### Build for Production
```bash
npm run build
```
- Creates optimized production build
- Output in `dist/` folder
- Minified and optimized files
- Ready to deploy

### Preview Production Build
```bash
npm run preview
```
- Preview production build locally
- Same as deployed version
- Helps test before actual deployment
- Available at: `http://localhost:4173`

---

## 📦 Installation & Setup

### Install Dependencies
```bash
npm install
```
- Installs all required packages
- Run this first time setup
- Use if you get dependency errors

### Install Specific Package
```bash
npm install package-name
```
Example:
```bash
npm install axios
```

### Install Dev Dependency
```bash
npm install -D package-name
```
Example:
```bash
npm install -D tailwindcss
```

### Update All Dependencies
```bash
npm update
```
- Updates to latest compatible versions
- Checks for security vulnerabilities

---

## 🔍 Debugging & Testing

### Check for Errors
```bash
npm run build
```
- Shows any build errors
- Returns exit code 1 if errors found

### Clear Node Modules (If Issues)
```bash
rm -r node_modules
npm install
```

### Clear npm Cache
```bash
npm cache clean --force
npm install
```

---

## 📊 Project Information

### View Installed Packages
```bash
npm list
```

### Check Package Version
```bash
npm list react
```

### View Available Scripts
```bash
npm run
```
Shows all available npm scripts in package.json

---

## 🌐 Server & Port Options

### Change Development Port
```bash
npm run dev -- --port 3000
```

### Use Host Machine on Network
```bash
npm run dev -- --host
```
Access from other devices on network

### Custom Configuration
```bash
npm run dev -- --port 3000 --host
```

---

## 📤 Deployment Commands

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir dist
```

### Build & Deploy to GitHub Pages
```bash
npm run build
npm run deploy
```
(Requires gh-pages setup)

---

## 🧹 Cleanup Commands

### Remove Build Folder
```bash
rm -r dist
```

### Remove Node Modules
```bash
rm -r node_modules
```

### Clean Cache
```bash
npm cache clean --force
```

---

## 🐛 Troubleshooting Commands

### Kill Process on Port 5173
Windows:
```bash
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

Unix/Mac:
```bash
lsof -ti:5173 | xargs kill -9
```

### Reinstall Dependencies
```bash
rm -r node_modules package-lock.json
npm install
```

### Check npm Version
```bash
npm --version
```

### Update npm
```bash
npm install -g npm@latest
```

---

## 📝 Git Commands (If Using Git)

### Initialize Git
```bash
git init
```

### Add Files to Staging
```bash
git add .
```

### Commit Changes
```bash
git commit -m "Your message"
```

### Push to Remote
```bash
git push origin main
```

### Clone Repository
```bash
git clone https://github.com/user/repo.git
```

---

## 🔧 Configuration Commands

### Create Tailwind Config
```bash
npx tailwindcss init
```

### Update Tailwind
```bash
npm install -D tailwindcss@latest
```

### Reinstall Specific Package
```bash
npm uninstall framer-motion
npm install framer-motion
```

---

## 📊 Performance & Optimization

### Check Bundle Size
```bash
npm run build
# Check dist/ folder size
```

### Analyze Production Build
```bash
npm run build
npm run preview
# Open DevTools → Network tab
```

---

## 🎯 Development Workflow

### Typical Development Session

1. **Start server**
   ```bash
   npm run dev
   ```

2. **Edit files** (changes auto-reload)

3. **Test changes** in browser

4. **Before committing**
   ```bash
   npm run build
   ```

5. **If all good, commit**
   ```bash
   git add .
   git commit -m "Description"
   ```

6. **Deploy**
   ```bash
   npm run build
   # Deploy dist/ folder
   ```

---

## 🚨 Common Issues & Commands

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### Dependencies Out of Date
```bash
npm update
```

### Missing Dependencies
```bash
npm install
```

### Build Fails
```bash
rm -r dist
rm -r node_modules
npm install
npm run build
```

### Styles Not Loading
```bash
npm run build
npm run preview
```

---

## 📚 View Configuration

### View package.json
```bash
cat package.json
```

### View Tailwind Config
```bash
cat tailwind.config.js
```

### View Vite Config
```bash
cat vite.config.js
```

---

## 💡 Tips & Tricks

### Save Output to File
```bash
npm run build > build-log.txt
```

### Run Command Quietly
```bash
npm run build --silent
```

### Force Reinstall
```bash
npm ci --force
```

### Check for Security Issues
```bash
npm audit
```

### Fix Security Issues
```bash
npm audit fix
```

---

## 🔐 Production Checklist

Before deploying:
- [ ] `npm run build` - No errors
- [ ] `npm run preview` - Works correctly
- [ ] Update version in package.json
- [ ] Add appropriate .gitignore
- [ ] Test on production-like environment

---

## 📞 Quick Command Reference

| Task | Command |
|------|---------|
| Start dev | `npm run dev` |
| Build prod | `npm run build` |
| Preview build | `npm run preview` |
| Install packages | `npm install` |
| View scripts | `npm run` |
| Check versions | `npm list` |
| Update packages | `npm update` |
| Clear cache | `npm cache clean --force` |
| Audit security | `npm audit` |
| Fix security | `npm audit fix` |

---

## 🎓 Learning Resources

- **npm Official**: https://docs.npmjs.com/
- **Node.js**: https://nodejs.org/en/docs/
- **Vite**: https://vitejs.dev/guide/cli.html
- **React**: https://react.dev/

---

**Pro Tip**: Bookmark this file for quick reference! 📌

Happy developing! 🚀
