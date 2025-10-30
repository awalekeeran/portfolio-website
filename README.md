# Portfolio Website

A modern, responsive portfolio website showcasing my work as a Senior Software Engineer. This site features project listings, blog integration, and professional information.

## Features

- 🎨 Modern, responsive design
- 📱 Mobile-first approach
- 🚀 Fast loading and optimized performance
- 📝 Blog integration (content from separate repository)
- 💼 Project showcase
- 🌙 Dark/Light theme support
- 📧 Contact form

## Tech Stack

- **Frontend**: React with TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Deployment**: GitHub Pages / Vercel / Netlify

## Project Structure

```
portfolio-website/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components
│   ├── hooks/          # Custom React hooks
│   ├── utils/          # Utility functions
│   ├── types/          # TypeScript type definitions
│   ├── styles/         # Global styles
│   └── assets/         # Images, fonts, etc.
├── public/             # Static files
└── tests/              # Test files
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/portfolio-website.git

# Navigate to project directory
cd portfolio-website

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_BLOG_CONTENT_REPO=YOUR_USERNAME/blog-content
VITE_GITHUB_TOKEN=your_github_personal_access_token
VITE_CONTACT_EMAIL=your.email@example.com
```

## Blog Content Integration

This website fetches blog content from a separate repository: [blog-content](https://github.com/YOUR_USERNAME/blog-content)

The blog content is managed separately to:
- Keep content version controlled
- Allow non-technical contributions
- Maintain separation of concerns
- Enable content reuse across platforms

## Deployment

### GitHub Pages

```bash
npm run build
npm run deploy
```

### Vercel/Netlify

Connect your repository and deploy automatically on push to main branch.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run lint` - Lint code
- `npm run format` - Format code with Prettier

## Contributing

This is a personal portfolio, but suggestions are welcome! Feel free to open an issue.

## License

MIT License - feel free to use this as inspiration for your own portfolio!

## Contact

- GitHub: [@YOUR_USERNAME](https://github.com/awalekeeran)
- LinkedIn: [Your LinkedIn](https://www.linkedin.com/in/awalekiran/)
- Email: keeran357@gmail.com
