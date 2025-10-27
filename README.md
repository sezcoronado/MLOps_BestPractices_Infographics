# 📊 ML Best Practices Infographic

An interactive infographic showcasing best practices in Machine Learning projects, including Object-Oriented Programming, project structure, code refactoring, version control, and reproducibility.

![ML Best Practices](https://img.shields.io/badge/ML-Best%20Practices-blue)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-4.3.9-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.2-38B2AC?logo=tailwind-css)

## 🎯 Project Overview

This project presents a comprehensive visual guide to Machine Learning best practices, covering:

- **Object-Oriented Programming principles** in ML contexts
- **Project structure** using Cookie Cutter Data Science
- **Code refactoring** strategies for efficiency and maintainability
- **Version control** for code, data, models, and experiments
- **Reproducibility** challenges and solutions
- **Team roles** in ML projects

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn** package manager

### Installation

1. **Clone or download the project**
```bash
git clone <your-repo-url>
cd ml-infographic
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:5173`

## 📁 Project Structure

```
ml-infographic/
├── src/
│   ├── App.jsx          # Main infographic component
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles with Tailwind
├── public/              # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
├── postcss.config.js    # PostCSS configuration
└── README.md            # Project documentation
```

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Create optimized production build |
| `npm run preview` | Preview production build locally |

## 🎨 Features

- ✅ **Responsive Design** - Works on desktop, tablet, and mobile
- ✅ **Interactive Elements** - Hover effects and smooth transitions
- ✅ **Modern UI** - Built with Tailwind CSS
- ✅ **Lucide Icons** - Beautiful, consistent iconography
- ✅ **Print-Friendly** - Optimized for PDF export
- ✅ **Fast Loading** - Powered by Vite

## 📤 Exporting the Infographic

### Option 1: Export as PDF

1. Open the infographic in your browser
2. Press `Ctrl + P` (Windows/Linux) or `Cmd + P` (Mac)
3. Settings:
   - Destination: **Save as PDF**
   - Margins: **None**
   - Scale: **100%**
4. Save

### Option 2: Export as High-Quality Image

**Chrome/Edge:**
1. Press `F12` to open DevTools
2. Press `Ctrl + Shift + P` (Windows) or `Cmd + Shift + P` (Mac)
3. Type: `capture full size screenshot`
4. Press Enter

**Firefox:**
1. Right-click on the page
2. Select "Take Screenshot"
3. Choose "Save full page"

### Option 3: Deploy to Web

```bash
npm run build
```

The optimized files will be in the `dist/` folder. Deploy to:
- [Vercel](https://vercel.com/)
- [Netlify](https://www.netlify.com/)
- [GitHub Pages](https://pages.github.com/)

## 🎨 Customization Guide

### Update Your Information

Edit `src/App.jsx` and find the credits section (near the end):

```jsx
<p className="font-semibold">Elaborado por: YOUR NAME HERE</p>
<p className="text-sm">Fecha: YOUR DATE | Institución: YOUR INSTITUTION</p>
```

### Change Color Scheme

Replace Tailwind color classes throughout `src/App.jsx`:

| Current | Alternative |
|---------|-------------|
| `indigo-600` | `green-600`, `purple-600`, `red-600` |
| `blue-500` | `emerald-500`, `violet-500`, `rose-500` |

### Modify Content Sections

Each section is clearly marked with comments in `src/App.jsx`:
- `{/* Sección 1: POO en ML */}`
- `{/* Sección 2: Estructura Cookie Cutter */}`
- `{/* Sección 3: Refactorización */}`
- etc.

### Add New Sections

Copy the pattern of any existing section and modify:

```jsx
<div className="mb-10">
  <div className="flex items-center gap-3 mb-4">
    <YourIcon className="text-indigo-600" size={36} />
    <h2 className="text-3xl font-bold text-indigo-900">Your Section Title</h2>
  </div>
  {/* Your content here */}
</div>
```

## 🔧 Troubleshooting

### Port 5173 Already in Use

Vite will automatically try the next available port (5174, 5175, etc.)

To manually set a port, edit `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000  // Your preferred port
  }
})
```

### Clear Vite Cache

```bash
# Windows PowerShell
Remove-Item -Recurse -Force node_modules/.vite

# Mac/Linux
rm -rf node_modules/.vite

# Then restart
npm run dev
```

### Reinstall Dependencies

```bash
# Windows PowerShell
Remove-Item -Recurse -Force node_modules
npm install

# Mac/Linux
rm -rf node_modules
npm install
```

## 🛡️ Technologies Used

- **[React 18](https://react.dev/)** - UI library
- **[Vite](https://vitejs.dev/)** - Build tool and dev server
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Lucide React](https://lucide.dev/)** - Beautiful icon library
- **[PostCSS](https://postcss.org/)** - CSS processor

## 📚 References

1. Sculley, D. et al. (2015). "Hidden Technical Debt in Machine Learning Systems". NIPS.
2. Cookie Cutter Data Science. [drivendata.github.io/cookiecutter-data-science](https://drivendata.github.io/cookiecutter-data-science/)
3. MLOps Principles. [ml-ops.org](https://ml-ops.org) (2024)
4. DVC Documentation. [dvc.org/doc](https://dvc.org/doc)
5. MLflow Documentation. [mlflow.org/docs/latest](https://mlflow.org/docs/latest/)
6. Ameisen, E. (2020). "Building Machine Learning Powered Applications". O'Reilly Media.
7. Google. "Rules of Machine Learning". [developers.google.com/machine-learning/guides/rules-of-ml](https://developers.google.com/machine-learning/guides/rules-of-ml)
8. Anthropic. (2025). Claude AI. [claude.ai](https://claude.ai)

## 👤 Author

**Sebastian Ezequiel Coronado Rivera** - A01212824  
Tecnológico de Monterrey - MNA - Operaciones de Aprendizaje Automático

*Infographic developed with assistance from Claude AI (Anthropic) for structure and visual design.*

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 💡 Tips

- 🎯 **For presentations**: Use fullscreen mode (F11) in browser
- 🖨️ **For printing**: Set printer to portrait orientation
- 🌐 **For sharing**: Deploy the `dist/` folder after `npm run build`
- 🔧 **For easy editing**: Install "ES7+ React/Redux/React-Native snippets" extension in VSCode

## ⭐ Show Your Support

If this project helped you, please give it a ⭐ on GitHub!

---

Made with ❤️ for Machine Learning Operations class