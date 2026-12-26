# Conversa Community Website

![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-2751A4?logo=github)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=white)

The official community website for **Conversa Community**, a youth-led organization that supports Myanmar students through learning, networking, collaboration, and personal development.

## Live Website

Visit the website: [https://hein-developer.github.io/conversa-community/](https://hein-developer.github.io/conversa-community/)

## Overview

Conversa Community provides a platform where young people can access learning opportunities, discover community projects, participate in volunteer activities, and connect with other members.

This responsive website introduces the organization and presents:

- Community mission and background
- Educational webinars
- Community and international projects
- Volunteer training and activities
- Organization founders and contact information

## Features

- Responsive design for desktop, tablet, and mobile devices
- Mobile navigation menu with backdrop, keyboard support, and focus management
- Programs and webinars organized into clear sections
- Community project gallery with descriptions and event dates
- Image lightbox for viewing project and volunteer photos
- Scroll reveal and subtle interactive animations
- Reduced-motion support for accessibility
- Clear links to social media and email contact details

## Pages

| Page | Description |
| --- | --- |
| `index.html` | Home page and introduction to Conversa Community |
| `about_us.html` | Organization mission, vision, and founding team |
| `programs.html` | Webinars and community projects |
| `volunteer.html` | Volunteer training, events, book club, and highlights |
| `contact_us.html` | Email addresses and official social media links |

## Screenshots

### Home

![Conversa Community home page](screenshots/home.png)

### About Us

![Conversa Community about page](screenshots/about-us.png)

### Programs

![Conversa Community programs page](screenshots/programs.png)

## Technology Stack

- HTML5
- CSS3
- JavaScript
- Tailwind CSS
- jQuery

## Project Structure

```text
conversa-community/
├── index.html
├── about_us.html
├── programs.html
├── volunteer.html
├── contact_us.html
├── app.js
├── style.css
├── image/
│   └── Website images and assets
├── screenshots/
│   └── README screenshots
└── README.md
```

## Running Locally

This project is built with plain HTML, CSS, and JavaScript. No package installation or build step is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/hein-developer/conversa-community.git
   ```

2. Open the project folder:

   ```bash
   cd conversa-community
   ```

3. Open `index.html` directly in a browser, or serve the folder with a local development server:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000` in a browser.

## Deployment

The website is deployed using **GitHub Pages**. The live branch can be updated by pushing the latest HTML, CSS, JavaScript, and image changes to the repository's Pages-enabled branch.

## Contributing

Contributions that improve accessibility, responsiveness, content accuracy, or maintainability are welcome.

Before submitting a change:

1. Check that all page links and image paths work.
2. Test the website at desktop and mobile widths.
3. Verify keyboard navigation and image lightbox behavior.
4. Keep filenames and paths consistent with the existing project structure.

## Author

**Hein Thu Tun**

- GitHub: [https://github.com/hein-developer](https://github.com/hein-developer)

## License

This project is available for review and educational use. Add a license file if you want to specify permissions for reuse, modification, or distribution.
