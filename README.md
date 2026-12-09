# Four-Member Resume & Biodata Website

A responsive, multi-page student portfolio website built for **Web Technology Laboratory Programming Assignment I**, presenting the Resumes and Biodata of four Computer Science and Engineering students:

- **Medha Nayak**
- **Prathik Poojary**
- **Manvitha**
- **Pooja M**

---

## Project Overview

This website provides a central landing page (`index.html`) featuring profile cards for all four team members, along with dedicated Resume and Biodata pages for each member (9 HTML pages in total). Every document page includes breadcrumb navigation, quick switching between Resume and Biodata views, collapsible sections powered by jQuery, and a print-ready layout via `window.print()`.

---

## Technologies Used

- **HTML5**: Semantic elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), structured tables, lists, and accessible navigation.
- **CSS3**: Custom properties (`:root` variables), Flexbox, CSS Grid, responsive media queries, smooth transitions, hover effects, and dedicated print styles (`css/print.css`).
- **JavaScript**: Mobile navigation toggle, dynamic active navigation states, card click navigation, and print triggers.
- **jQuery (3.7.1)**: `$(document).ready()`, click event handling, smooth scrolling, `slideToggle()` show/hide section interactions, scroll-to-top button, and scroll-triggered reveal animations.

---

## Folder Structure

```text
.
├── index.html
├── README.md
├── assets/
│   └── favicon.svg
├── css/
│   ├── style.css
│   └── print.css
├── js/
│   └── main.js
└── pages/
    ├── medha-resume.html
    ├── medha-biodata.html
    ├── prathik-resume.html
    ├── prathik-biodata.html
    ├── manvitha-resume.html
    ├── manvitha-biodata.html
    ├── pooja-resume.html
    └── pooja-biodata.html
```

---

## How to Run the Website Locally

### Option 1: Open Directly in a Browser
1. Download or clone this project folder.
2. Double-click `index.html` to open it in any modern web browser (Chrome, Edge, Firefox, Safari).

### Option 2: Run with a Local Development Server
If you have Python installed:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

Or, using VS Code **Live Server**:
1. Open the project folder in Visual Studio Code.
2. Right-click `index.html` and select **Open with Live Server**.

---

## How to Upload the Project to GitHub

1. Create a new repository on [GitHub](https://github.com/new) (e.g., `team-resume-biodata-website`).
2. Initialize Git in your project folder and push the files:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Four-member resume and biodata website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```

---

## How to Enable GitHub Pages

1. Open your repository on GitHub.
2. Go to **Settings** → **Pages** (in the left sidebar).
3. Under **Build and deployment** → **Source**, select **Deploy from a branch**.
4. Under **Branch**, select **main** and choose **/ (root)** as the folder.
5. Click **Save**.

---

## How to Access the Published Website

After saving the GitHub Pages settings, wait 1–2 minutes for the deployment to complete. Your live site will be available at:

```text
https://<your-username>.github.io/<your-repo-name>/
```

You can also view the exact published URL directly at the top of **Settings → Pages** once deployment finishes.
