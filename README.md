# My Portfolio - React Version

A modern, responsive portfolio website built with **React**, featuring smooth navigation, contact form, and showcasing your projects and skills.

## Features

- ✨ **Responsive Design** - Works seamlessly on all devices
- 🎨 **Modern UI** - Clean and professional interface
- 📱 **Mobile Menu** - Hamburger navigation for mobile devices
- 🔗 **Smooth Navigation** - Smooth scroll to sections
- 💌 **Contact Form** - Get in touch form with validation
- 🎯 **Active Link Highlighting** - Current section highlighting in navbar
- ⚡ **Fast Performance** - Optimized React components

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx      # Navigation bar with mobile menu
│   ├── Hero.jsx        # Hero/welcome section
│   ├── About.jsx       # About me section
│   ├── Skills.jsx      # Skills section
│   ├── Projects.jsx    # Projects showcase
│   ├── Contact.jsx     # Contact form section
│   └── Footer.jsx      # Footer
├── App.jsx             # Main App component
├── App.css             # App styles
├── index.js            # React entry point
└── index.css           # Global styles
public/
└── index.html          # HTML template
package.json           # Project dependencies
```

## Installation

1. **Clone or navigate to the project:**

```bash
cd My-Portfolio-master
```

2. **Install dependencies:**

```bash
npm install
```

## Running the Project

### Development Mode

```bash
npm start
```

Opens [http://localhost:3000](http://localhost:3000) in your browser. The page will reload when you make changes.

### Production Build

```bash
npm run build
```

Builds the app for production in the `build` folder.

## Technologies Used

- **React 18** - UI library
- **CSS3** - Styling and animations
- **React Hooks** - State management (useState, useEffect)
- **Responsive Design** - Mobile-first approach

## Customization

### Update Personal Information

Edit `src/components/` files to add your information:

- **Navbar.jsx** - Change logo text
- **Hero.jsx** - Update title and description
- **About.jsx** - Add your bio
- **Skills.jsx** - Add your skills
- **Projects.jsx** - Add your projects
- **Contact.jsx** - Form handling logic
- **Footer.jsx** - Social links

### Modify Colors and Styles

Edit `src/index.css` CSS variables:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  /* ... other colors */
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

ISC

## Author

Deepak Jangid
