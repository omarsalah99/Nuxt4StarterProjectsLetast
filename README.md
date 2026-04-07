# 🚀 Nuxt 4 Starter

A professional, high-performance, and feature-rich Nuxt 4 starter project designed for modern web applications. This project comes pre-configured with industry-standard tools and a robust design system to accelerate your development process for any type of project.

---

## ✨ Features

- **Nuxt 4 Architecture**: Leverages the latest Nuxt features for superior performance and developer experience.
- **⚡ Nuxt UI & Tailwind v4**: Powered by the newest @nuxt/ui v4 for beautiful, accessible, and fast-to-build interfaces with Tailwind CSS v4.
- **🌍 Full I18n Support**:
  - Bilingual (Arabic & English) support.
  - Automatic RTL/LTR switching.
  - SEO-friendly URL prefixes.
- **🛡️ Form Validation**: Seamless validation using **Vee-Validate** and **Yup**.
- **🎨 Advanced Design System**: Centrally managed design tokens (colors, typography, spacing) in `app/assets/css/main.css`.
- **📦 State Management**: Global state management with **Pinia**.
- **🖼️ Image Optimization**: Built-in optimization using **@nuxt/image** (WebP/Avif support).
- **🔗 Custom API Plugin**: Pre-configured `$fetch` wrapper with request/response interceptors for easy backend integration.
- **🔍 SEO Ready**: Pre-configured SEO meta tags and transitions in `app.vue`.

---

## 🛠️ Tech Stack

- **Framework**: [Nuxt 4](https://nuxt.com/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & [@nuxt/ui](https://ui.nuxt.com/)
- **Store**: [Pinia](https://pinia.vuejs.org/)
- **I18n**: [@nuxtjs/i18n](https://i18n.nuxtjs.org/)
- **Forms**: [Vee-Validate](https://vee-validate.logaretm.com/v4/) & [Yup](https://github.com/jquense/yup)
- **Fonts**: Cairo (Google Fonts via @nuxt/fonts)

---

## 🚀 Getting Started

### 1. Prerequisites

- **Node.js**: `^20.19.0` or `>=25.5.2` (Recommended)
- **npm / pnpm / yarn / bun**

### 2. Setup

Clone the repository and install dependencies:

```bash
# install dependencies
npm install
```

### 3. Environment Variables

Create a `.env` file based on `example.env` (if provided) and add your configurations:

```env
# Example Env
API_BASE_URL=https://your-api.com
MAP_API_KEY=your_key
```

### 4. Development

Start the development server:

```bash
npm run dev
```

### 5. Production

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## 📂 Project Structure

```text
├── app/
│   ├── assets/        # Styles (main.css), fonts, media
│   ├── components/    # Vue components (Auto-imported)
│   ├── composables/   # Reusable logic (Auto-imported)
│   ├── configs/       # Nuxt UI and library configs
│   ├── pages/         # Application routes
│   ├── plugins/       # Custom plugins (API, etc.)
│   └── app.vue        # Main entry point
├── i18n/              # Localization files (ar/en)
├── public/            # Static assets
└── nuxt.config.ts     # Nuxt configuration
```

---

## 👨‍💻 Author

**Omar Salah**

- [Github](https://github.com/yourusername) (Replace with your actual link)
- [LinkedIn](https://linkedin.com/in/yourprofile) (Replace with your actual link)

---

## 📄 License

This project is open-source. Feel free to use it as a base for your own projects.
