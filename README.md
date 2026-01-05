# Product Experience - React.js Frontend Challenge

A modern, narrative-driven React.js frontend showcasing **four core products** with immersive animations and interactive UI.  

---

## Design Philosophy

- Focused on **storytelling over grids**, giving each product its own full-screen section.  
- **Immersive experience**: floating images, parallax effects, fade-in text, and hover interactions.  
- **Responsive and polished**: works seamlessly on mobile, tablet, and desktop.  
- Micro-interactions enhance engagement: buttons glow, images zoom on hover, and animations are smooth but lightweight.  

---

## Features Implemented

- Hero section with animated heading and **floating background shapes**  
- Four product sections with:  
  - **Floating/parallax product images**  
  - **Hover zoom** that continues floating after release  
  - Fade-in text animation on scroll  
- CTA button on the last product with **glow effect on hover**  
- Fully responsive layout for all devices  

---
## 🛠 Features

- **Narrative-driven UI:** Each product has its own full-screen section with unique gradients.  
- **Animations & Micro-interactions:**  
  - Floating background shapes  
  - Parallax floating product images  
  - Zoom on image hover  
  - Fade-in text on scroll  
  - Glowing hover effect on last product button  
- **Responsive design:** Mobile-first with adaptive layouts for all devices.  
- **Clean React architecture:** Components for Hero and StorySection, JSON-driven product data.  
- **Built with:** React.js, Tailwind CSS, Framer Motion  

## Technical Stack & Installed Tools

- **React.js** – Frontend framework  
- **Tailwind CSS** – Utility-first styling  
- **Framer Motion** – Animations and floating/parallax effects  
- **JSON** – Products data storage for dynamic rendering  
- **npm packages installed:**  
  - `framer-motion` → for smooth animations  
  - `tailwindcss` → for styling  
- Clean component-based architecture (`Hero.jsx`, `StorySection.jsx`)  

---

## Project Structure

product-experience/      
├─ node_modules/
├─ public/
│   └─ index.html
├─ src/
│   ├─ components/
│   │   ├─ Hero.jsx
│   │   └─ StorySection.jsx
│   ├─ data/
│   │   └─ products.json
│   ├─ App.js
│   └─ index.js
├─ package.json
├─ tailwind.config.js
└─ README.md         

- `Hero.jsx` → First screen with animated heading and floating background shapes  
- `StorySection.jsx` → Product sections with floating images, fade-in text, hover effects, and CTA button  
- `products.json` → Stores product information for rendering dynamically  


