# Kyi Phyu Sin — Civil Engineer Portfolio

A personal portfolio website for **Kyi Phyu Sin**, Civil Engineer based in Bangkok, Thailand. Built as a static site deployed on Vercel, with GitHub used as the content store.

## Live Site

Deployed via [Vercel](https://vercel.com). Connect this repository to a Vercel project to deploy.

## Project Structure

```
index.html              # Main portfolio page
portfolio-details.html  # Project detail page
admin.html              # Content management page (password protected)
data/
  portfolio-content.json  # Portfolio content (source of truth)
api/
  portfolio-content.js    # Vercel serverless function (read/write content)
assets/
  css/        # Stylesheets
  js/         # Client-side scripts (portfolio-content.js, portfolio-admin.js)
  img/        # Images
  vendor/     # Third-party libraries (Bootstrap, AOS, Swiper, etc.)
forms/
  contact.php # Contact form handler
instructions.md  # Deployment and setup guide
```

## Tech Stack

- HTML5 / CSS3 / JavaScript (vanilla)
- Bootstrap 5
- AOS (Animate on Scroll)
- Swiper.js
- GLightbox
- Isotope Layout
- Vercel (hosting + serverless functions)
- GitHub Contents API (content storage)

## Content Management

Portfolio content is stored in `data/portfolio-content.json` and managed through the admin page at `/admin.html`.

The admin page communicates with the Vercel serverless function at `/api/portfolio-content`, which reads and writes the JSON file directly to this GitHub repository via the GitHub Contents API.

### Deploying and configuring content management

See [instructions.md](instructions.md) for the full setup guide, including:

- Creating a GitHub personal access token
- Adding Vercel environment variables
- Using the admin page to publish content changes

## Local Development

Open `index.html` directly in a browser for a static preview. Content will be loaded from `data/portfolio-content.json` via the API fallback (no GitHub env vars required for read-only viewing).

To run the serverless function locally, use the [Vercel CLI](https://vercel.com/docs/cli):

```bash
npm i -g vercel
vercel dev
```

## About

**Kyi Phyu Sin** is a Civil Engineer with expertise in structural design, BIM (Building Information Modelling), AutoCAD, ETABS, SAP2000, and Revit. Graduate of Rangsit University (BEng Civil, 2022–2025). Winner of the Seismic-Resistant Model Building Competition 2024 at the Asian Institute of Technology.

- Email: kyiphyusin15@gmail.com
- LinkedIn: [linkedin.com/in/kyi-phyu-sin15](https://linkedin.com/in/kyi-phyu-sin15)
- Location: Bangkok, Thailand
