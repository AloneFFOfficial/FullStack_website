# Chaitanya Lohani's Portfolio

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🚀 **Modern Tech Stack**: Built with Next.js 15, TypeScript, and Tailwind CSS
- 📱 **Responsive Design**: Fully responsive across all devices
- 🎨 **Beautiful UI**: Clean, modern design with smooth animations
- ⚡ **Fast Performance**: Optimized for speed and SEO
- 🎯 **Interactive Elements**: Smooth scrolling, hover effects, and animations
- 📧 **Contact Form**: Working contact form with validation
- 🌟 **Dynamic Content**: Skills and projects loaded from JSON files

## Sections

- **Hero**: Introduction with animated typing effect
- **About**: Personal information and resume download
- **Skills**: Technical skills with icons
- **Education**: Educational background
- **Projects**: Portfolio projects with links
- **Experience**: Work experience timeline
- **Contact**: Contact form and information

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio-nextjs
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Deployment

This project is configured for easy deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

## Customization

### Adding Projects

Edit `public/data/projects.json` to add or modify projects.

### Adding Skills

Edit `public/data/skills.json` to add or modify skills.

### Contact Form

The contact form is configured to work with the API route at `/api/contact`. You can integrate it with email services like:
- SendGrid
- Resend
- Nodemailer

### Styling

The project uses Tailwind CSS for styling. You can customize the design by modifying the Tailwind classes in the components.

## File Structure

```
src/
├── app/
│   ├── api/contact/     # Contact form API
│   ├── experience/      # Experience page
│   ├── projects/        # Projects page
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/          # React components
├── data/               # JSON data files
└── types/              # TypeScript types
```

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

- **Email**: chaitanyalohani175@gmail.com
- **LinkedIn**: [Chaitanya Lohani](https://www.linkedin.com/in/Chaitanya-lohani)
- **GitHub**: [AloneFFOfficial](https://github.com/AloneFFOfficial)

---

Made with ❤️ by Chaitanya Lohani