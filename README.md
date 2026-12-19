# 🍛 Saffron Table - Responsive Restaurant Website
 
**System Bytes Web Development Internship · Week 02 · Task 02**
*Design and Develop a Responsive Business Website*
 
<p align="center">
  <a href="https://saffron-table-cafe.vercel.app/"><img src="https://img.shields.io/badge/Live%20Demo-Visit%20Website-c2410c?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo"></a>
</p>
 
<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Deployed%20on-Vercel-000000?logo=vercel&logoColor=white" alt="Vercel">
  <img src="https://img.shields.io/badge/Responsive-Yes-16a34a" alt="Responsive">
</p>
 
## 🔗 Live Demo
 
**🌐 Website:** [https://saffron-table-cafe.vercel.app/](https://saffron-table-cafe.vercel.app/)
 
A modern, responsive website for **Saffron Table**, a fictional desi kitchen in Multan, Pakistan. It serves authentic Pakistani dishes with a modern twist. It features a dark mode toggle, smooth animations and a fully interactive menu.
 
---
 
## 💡 Business Idea
 
Saffron Table is a family-run restaurant that grew into a loved neighbourhood eatery. The website promotes its menu, builds trust through reviews and makes it easy for customers to find the restaurant and reserve a table.
 
---
 
## ✨ Features
 
### Sections (as per assignment)
| Section | Details |
|---|---|
| **Navigation Bar** | Brand logo, nav links, active-link highlight, mobile hamburger menu, dark mode toggle |
| **Hero** | Animated headline, intro text, call-to-action buttons, floating badges, animated counters |
| **About** | Business story, mission and images |
| **Menu** | 23 dishes with image, title, price and description, plus category filter |
| **Why Choose Us** | 3 feature cards with icons |
| **Testimonials** | 3 customer reviews in an auto-playing slider |
| **FAQ** | Interactive accordion |
| **Contact** | Email, phone, hours, embedded Google Map and a validated contact form |
| **Footer** | Copyright, social links and quick navigation links |
 
### JavaScript Features
- 🌗 Dark / light mode toggle (saves choice in `localStorage`, respects system preference)
- 📱 Mobile navigation toggle
- ⬆️ Scroll-to-top button
- ✅ Contact form validation (name, email, message)
- 🎠 Testimonial slider with dots and autoplay
- 🍽️ Menu category filter (All, Mains, BBQ, Starters, Sweets, Drinks)
- ❓ FAQ accordion
- 📊 Scroll progress bar, scroll-reveal animations, animated number counters
- 🖱️ 3D tilt and glow effect on menu cards
 
### Bonus Challenges Completed
- ✔ Animated hero section
- ✔ Smooth scrolling effects
- ✔ Custom loading animation
 
---
 
## 📱 Responsive Design
 
Built with **CSS Flexbox, CSS Grid and media queries**. Tested for:
- Desktop (1200px and above)
- Tablet (around 768px)
- Mobile (480px and below)
 
Text stays readable, images scale, cards adjust to screen size, the navigation collapses into a hamburger menu and there is no horizontal scrolling. Animations are turned off for users who prefer reduced motion.
 
---
 
## 🛠️ Technologies
 
- **HTML5** - semantic structure
- **CSS3** - variables, Grid, Flexbox, animations, dark theme
- **JavaScript (ES6)** - interactivity, no libraries or frameworks
- **Google Fonts** - Playfair Display and Inter
- **Unsplash** - food and restaurant photos
- **Google Maps Embed** - location map
 
---
 
## 📁 Project Structure
 
```
Week-02-Business-Website/
├── index.html        # Page structure and content
├── css/
│   └── style.css     # All styling, themes and animations
├── js/
│   └── main.js       # All interactive features
├── assets/           # Place local images here (optional)
└── README.md
```
 
---
 
## 🚀 How to Run
 
**Option 1: Online**
Visit the live site: https://saffron-table-cafe.vercel.app/
 
**Option 2: Locally**
1. Download or clone this repository.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox or Safari).
3. An internet connection is needed for fonts, images and the map.
 
No installation or build step is needed.
 
---
 
## 🖼️ Using Your Own Images
 
Images are loaded from Unsplash links. To use local images:
1. Save your photos into the `assets/` folder.
2. In `index.html`, change each `<img src="...">` to your file, e.g. `src="assets/biryani.jpg"`.
 
If an image fails to load, the card shows a coloured emoji placeholder instead of a broken image.
 
---
 
## 🌐 Deployment
 
The website is deployed on **Vercel**: [https://saffron-table-cafe.vercel.app/](https://saffron-table-cafe.vercel.app/)
 
### Push to GitHub
```bash
git init
git add .
git commit -m "Week 02 - Responsive Restaurant Website"
git branch -M main
git remote add origin https://github.com/<your-username>/Week-02-Business-Website.git
git push -u origin main
```
 
### Deploy on Vercel
1. Sign in at [vercel.com](https://vercel.com) with your GitHub account.
2. Click **Add New → Project** and import the `Week-02-Business-Website` repository.
3. Framework Preset: **Other** (it is a static site, no build command needed).
4. Click **Deploy**. Vercel gives you a live link and redeploys automatically on every `git push`.
 
---
 
## 📸 Screenshots
 
Live site: https://saffron-table-cafe.vercel.app/
 
Add your screenshots here before submitting:
 
| Desktop (Light) | Desktop (Dark) | Mobile |
|---|---|---|
| `screenshots/desktop-light.png` | `screenshots/desktop-dark.png` | `screenshots/mobile.png` |
 
---
 
## 👤 Author
 
**Your Name**
System Bytes Web Development Internship
GitHub: `https://github.com/<your-username>`
Live Website: https://saffron-table-cafe.vercel.app/
 
*System Bytes - Turning Ideas Into Digital Solutions.*
 
