# OBSoft - Professional Web Development Solutions

A modern, responsive commercial website for OBSoft, a tech startup specializing in web development solutions. Built with React, TailwindCSS, and Framer Motion for smooth animations and professional design.

## 🚀 Features

- **Modern Design**: Dark theme with gray prominence and gradient accents
- **Smooth Animations**: Framer Motion powered transitions and parallax effects
- **Responsive Layout**: Mobile-first design that works on all devices
- **Interactive Elements**: Hover effects, scroll animations, and dynamic content
- **Professional Sections**:
  - Hero section with typing animation and parallax
  - Services showcase with detailed cards
  - About section with team and company values
  - Portfolio with filtering capabilities
  - Contact form with validation
  - Footer with social links

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Intersection Observer** - Scroll-triggered animations
- **React Typed** - Typing animation effects

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd obsoft-website
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎨 Design Features

### Color Scheme

- **Primary Dark**: `#0a0a0a`
- **Secondary Dark**: `#1a1a1a`
- **Gray Primary**: `#404040`
- **Accent Blue**: `#3b82f6`
- **Accent Purple**: `#8b5cf6`
- **Accent Green**: `#10b981`

### Animation Effects

- Parallax scrolling on hero section
- Smooth page transitions
- Hover animations on cards and buttons
- Scroll-triggered animations
- Loading screen with logo animation
- Floating particles and geometric shapes

### Responsive Breakpoints

- Mobile: `< 768px`
- Tablet: `768px - 1024px`
- Desktop: `> 1024px`

## 📱 Sections Overview

### 1. Hero Section

- Animated logo and company name
- Typing animation for services
- Call-to-action buttons
- Statistics showcase
- Scroll indicator

### 2. Services Section

- 6 service cards with icons
- Hover animations
- Technology stack display
- Feature lists

### 3. About Section

- Company story and mission
- Team member profiles
- Core values showcase
- Statistics grid

### 4. Portfolio Section

- Project filtering by category
- Project cards with images
- Technology tags
- Feature highlights

### 5. Contact Section

- Contact form with validation
- Company contact information
- FAQ section
- Multiple contact methods

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Netlify

1. Build the project
2. Upload the `build` folder to Netlify
3. Configure custom domain if needed

### Deploy to Vercel

1. Connect your GitHub repository to Vercel
2. Vercel will automatically deploy on push to main branch

## 📝 Customization

### Updating Content

- Edit component files in `src/components/`
- Update company information in respective sections
- Modify services, portfolio items, and team members

### Styling Changes

- Modify `tailwind.config.js` for theme customization
- Update `src/index.css` for global styles
- Component-specific styles use Tailwind classes

### Adding New Sections

1. Create new component in `src/components/`
2. Import and add to `src/App.js`
3. Update navigation in `src/components/Navbar.js`

## 🔧 Development

### Project Structure

```
src/
├── components/
│   ├── Navbar.js
│   ├── Hero.js
│   ├── Services.js
│   ├── About.js
│   ├── Portfolio.js
│   ├── Contact.js
│   ├── Footer.js
│   ├── ScrollToTop.js
│   └── LoadingScreen.js
├── App.js
├── index.js
└── index.css
```

### Key Dependencies

- `framer-motion`: Animation library
- `react-intersection-observer`: Scroll animations
- `react-typed`: Typing effects
- `tailwindcss`: Styling framework

## 📄 License

This project is created for OBSoft and is proprietary software.

## 🤝 Support

For support or questions about this website, please contact:

- Email: hello@obsoft.com
- Phone: +1 (555) 123-4567

---

Built with ❤️ by OBSoft Development Team
