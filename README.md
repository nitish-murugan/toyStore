# ToyWorld - E-Commerce Website

A professional, modern toy store e-commerce website built with React and React Router.

## 🎯 Features

- **Home Page**: Eye-catching banners, special sales section, and category showcase
- **Category Pages**: Browse products by category with filtering options
- **Product Pages**: Detailed product information with images, pricing, features, and reviews
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile
- **Smooth Navigation**: Client-side routing with React Router for seamless page transitions
- **Professional UI**: Clean, modern design inspired by top e-commerce sites

## 🛠️ Technologies Used

- **React 19**: Modern UI library
- **React Router DOM**: Client-side routing
- **Vite**: Fast build tool and dev server
- **CSS3**: Custom styling with modern features

## 🚀 Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and visit: `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx      # Site header with navigation
│   ├── Banner.jsx      # Homepage banners
│   ├── ProductCard.jsx # Product display card
│   └── CategoryCard.jsx # Category display card
├── pages/              # Page components
│   ├── Home.jsx        # Homepage
│   ├── ProductPage.jsx # Product detail page
│   └── CategoryPage.jsx # Category listing page
├── data/               # Data and content
│   └── productsData.js # Product and category data
└── App.jsx             # Main app with routing
```

## 🎨 Features

### Navigation Flow
- Click on **Category Cards** → View all products in that category
- Click on **Product Cards** → View detailed product information
- **Back buttons** and **breadcrumbs** for easy navigation

### Responsive Design
- Desktop: Full layout with all features
- Tablet: Optimized grid layouts
- Mobile: Single-column layouts with hamburger menu

## 📝 Customization

Edit `src/data/productsData.js` to add/modify products and categories.

---

Built with ❤️ using React + Vite
