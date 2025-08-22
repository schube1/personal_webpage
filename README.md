# Vinzent Portfolio

A modern, responsive portfolio website built with Next.js 14 and Tailwind CSS.

## Features

- **Modern Design**: Clean, professional layout with dark mode support
- **Responsive**: Mobile-first design that works on all devices
- **Fast**: Built with Next.js 14 for optimal performance
- **Customizable**: Easy to edit content through the `data/profile.ts` file
- **Accessible**: Semantic HTML and proper ARIA labels

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

## Customization

### 1. Update Profile Information

Edit `data/profile.ts` to customize:
- Personal information (name, title, location)
- Contact details and social links
- Projects and experience
- Skills and education
- Research work

### 2. Replace Images

- **Avatar**: Replace `public/avatar.jpg` with your headshot
- **OG Image**: Replace `public/og.png` with your banner image
- **Resume**: Add `public/resume.pdf` and update `resumeUrl` in profile data

### 3. Styling

- Modify `app/globals.css` for custom CSS
- Update `tailwind.config.ts` for theme customization
- Edit component files for layout changes

## Project Structure

```
├── app/                 # Next.js app directory
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/          # React components
│   ├── Navbar.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── Highlights.tsx  # Key achievements
│   ├── Projects.tsx    # Project showcase
│   ├── Experience.tsx  # Work experience
│   ├── Skills.tsx      # Technical skills
│   ├── Education.tsx   # Academic background
│   ├── Research.tsx    # Research work
│   ├── Contact.tsx     # Contact information
│   └── Footer.tsx      # Site footer
├── data/               # Content data
│   └── profile.ts      # Profile information
└── public/             # Static assets
    ├── avatar.jpg      # Profile picture
    └── og.png          # Social media banner
```

## Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/personal_webpage)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

**Quick Deploy**: Click the button above to deploy directly to Vercel!

### Other Platforms

Build the project and deploy the `out` directory:
```bash
npm run build
npm run export  # If using static export
```

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **React 18**: Modern React with hooks
- **Lucide React**: Beautiful icons

## License

MIT License - feel free to use this template for your own portfolio!

## Support

If you have any questions or need help customizing your portfolio, feel free to open an issue or reach out. 