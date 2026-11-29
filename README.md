
# NovaTech - Reusable Website Template

A modern, responsive, and customizable website template built with HTML, CSS, and JavaScript.

Designed to help developers and businesses create professional websites with minimal code changes.

---

## Features

- Modern and responsive design.
- Reusable website structure.
- Dynamic content configuration.
- Customizable colors and typography.
- Light and dark mode support.
- Configurable website sections.
- Dynamic services and portfolio items.
- Testimonials and pricing plans.
- Interactive FAQ section.
- Contact section and WhatsApp integration.
- Scroll reveal animations.
- No external framework required.

---

## Project Structure

```text
my-template/
│
├── assets/
│   ├── icons/
│   └── images/
│
├── css/
│   └── style.css
│
├── js/
│   ├── script.js
│   └── site-data.js
│
├── index.html
└── README.md
```

---

## Getting Started

### 1. Download or Clone

Download the project files or clone the repository.

### 2. Open the Project

Open the project folder using your preferred code editor.

### 3. Run the Website

Open `index.html` in a browser.

For local development, using a local development server is recommended.

---

## Customization

Most website customization can be done through:

`js/site-data.js`

This file contains the website content, branding, theme settings, and section configuration.

### 1. Website Information

Update the website name, title, and description inside the `site` object.

### 2. Logo and Branding

Customize the logo type, text, image path, and alternative text.

### 3. Colors and Typography

Modify the `theme.colors` and `theme.typography` properties.

### 4. Website Content

Customize the content of:

- Hero
- About
- Services
- Portfolio
- Testimonials
- Pricing
- FAQ
- CTA
- Contact
- Footer

### 5. Section Visibility

Enable or disable website sections through:

`settings.sections`

Set a section to `true` to enable it or `false` to disable it.

### 6. Images

Replace the images inside `assets/images/` and update their paths in `site-data.js`.

---

## Theme Settings

The template supports light and dark modes.

You can configure:

- Default theme.
- Theme toggle availability.
- Theme storage key.

Each website should use a unique storage key to keep its theme preference separate.

---

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Google Fonts

---

## Browser Support

Designed for modern browsers that support current HTML, CSS, and JavaScript features.

---

## License

Add your license and usage terms before distributing or selling this template.

---

## Support

For questions, customization, or technical support, contact the template provider.
