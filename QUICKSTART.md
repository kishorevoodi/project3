# ⚡ Quick Start Guide - Logic Island

## 30-Minute Setup

### Step 1: Install Dependencies (2 min)
```bash
cd e:\project3
npm install
```

### Step 2: Setup Database (5 min)

#### PostgreSQL Database Setup:
```bash
# If using PostgreSQL locally or Docker
# Update DATABASE_URL in .env.local

# Example:
DATABASE_URL="postgresql://postgres:password@localhost:5432/logic_island"
```

### Step 3: Environment Configuration (2 min)

Create `.env.local` file:
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/logic_island"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-a-32-char-random-string-here"
```

**To generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### Step 4: Initialize Database (3 min)
```bash
npx prisma generate
npx prisma migrate dev --name init
```

### Step 5: Start Development Server (1 min)
```bash
npm run dev
```

Visit: `http://localhost:3000`

---

## 🎯 Testing Features

### 1. Test Login Page
- Visit: `http://localhost:3000/login`
- Check ocean animations, waves, particles
- Try floating surfer animation

### 2. Test Signup
- Create new account
- Select animal avatar
- Verify glassmorphism UI

### 3. Test Workspace
- Go to `/workspace`
- See global surfing animation
- Click avatar for profile modal
- Ask questions: "palindrome", "binary tree", "linked list", "recursion"
- View diagrams, code, and analysis

### 4. Test Features
```
Left Panel:    Generated code with syntax highlighting
Center Panel:  Chat interface with messages
Right Panel:   AI analysis with diagrams
Header:        Avatar system, user info, branding
```

---

## 📋 Checklist

- [ ] Dependencies installed
- [ ] `.env.local` created with all variables
- [ ] Database initialized (`npx prisma migrate dev`)
- [ ] Server running on `http://localhost:3000`
- [ ] Can access login page
- [ ] Can create account
- [ ] Can select avatar
- [ ] Can see workspace
- [ ] Ocean animation visible
- [ ] Chat works
- [ ] Diagrams render

---

## 🔍 Debugging

### Check if all imports work:
```bash
# No import errors in browser console
```

### Verify database connection:
```bash
npx prisma studio
# Should show user table
```

### Clear cache if issues:
```bash
rm -rf .next node_modules
npm install
npm run dev
```

---

## 🎨 Key Files to Explore

| File | Purpose |
|------|---------|
| `app/workspace/page.js` | Main dashboard |
| `components/animations/GlobalSurfingAnimation.jsx` | Ocean background |
| `components/ui/AnimalAvatarSystem.jsx` | Avatar system |
| `components/workspace/SmartQuestionAnalyzer.jsx` | AI analyzer |
| `app/globals.css` | Global styles + animations |
| `tailwind.config.js` | Theme configuration |

---

## 🚀 Next Steps

1. ✅ Complete setup above
2. 🎨 Customize colors in `tailwind.config.js`
3. 🔌 Connect real API endpoints
4. 🤖 Integrate OpenAI/Claude
5. 📱 Test on mobile devices
6. 🚀 Deploy to Vercel

---

## 🆘 Need Help?

### Common Issues

**Issue:** `DATABASE_URL not set`
```bash
# Solution: Check .env.local file exists and is correctly formatted
cat .env.local
```

**Issue:** Mermaid not rendering
```bash
# Solution: Clear cache and restart
rm -rf .next
npm run dev
```

**Issue:** Avatar not saving
```bash
# Solution: Verify NextAuth session is active
# Check Network tab in DevTools for API calls
```

---

## 📞 Support

For issues, check:
1. Browser console for errors
2. Terminal output for server errors
3. `.env.local` file for missing variables
4. Database connection with `npx prisma studio`

---

**Ready to surf?** 🏄 Start building on Logic Island!
