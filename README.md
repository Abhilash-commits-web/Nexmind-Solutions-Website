# Nexmind Solutions Website

Enterprise-grade AI voice agents for customer service. Built with Next.js 16, TypeScript, and Tailwind CSS v4.

## Features

- Modern, responsive design
- Next.js 16 with App Router
- TypeScript for type safety
- Tailwind CSS v4 for styling
- Server Actions for form handling
- SEO optimized with sitemap and robots.txt
- Security headers configured
- Docker support for production deployment

## Tech Stack

- **Framework:** Next.js 16
- **Language:** TypeScript 5.9
- **Styling:** Tailwind CSS v4
- **Testing:** Vitest + React Testing Library
- **Linting:** ESLint with Next.js config
- **Formatting:** Prettier
- **CI/CD:** GitHub Actions

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/nexmind-website.git
cd nexmind-website
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env.local
```

4. Update environment variables in `.env.local`:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
CONTACT_EMAIL=info@nexmind.co.in
SUPPORT_EMAIL=info@nexmind.co.in
```

### Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

Build the application:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage

## Project Structure

```
.
├── app/                    # Next.js app directory
│   ├── actions/           # Server actions
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── integrations/      # Integrations page
│   ├── legal/             # Legal pages (privacy, terms, security)
│   ├── pricing/           # Pricing page
│   ├── resources/         # Resources page
│   ├── solutions/         # Solutions pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── error.tsx          # Error boundary
│   ├── loading.tsx        # Loading state
│   ├── not-found.tsx      # 404 page
│   ├── robots.ts          # Robots.txt
│   └── sitemap.ts         # Sitemap
├── components/            # React components
├── __tests__/            # Test files
├── public/               # Static assets
├── .github/              # GitHub Actions workflows
├── Dockerfile            # Docker configuration
├── next.config.js        # Next.js configuration
├── tailwind.config.js    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── vitest.config.ts      # Vitest configuration
```

## Testing

Run the test suite:

```bash
npm test
```

Run tests in watch mode during development:

```bash
npm run test:watch
```

Generate coverage report:

```bash
npm run test:coverage
```

## Docker Deployment

Build the Docker image:

```bash
docker build -t nexmind-website .
```

Run the container:

```bash
docker run -p 3000:3000 nexmind-website
```

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Public site URL | Yes | - |
| `NEXT_PUBLIC_API_URL` | API URL | No | - |
| `CRM_API_URL` | CRM API endpoint | No | - |
| `CRM_API_KEY` | CRM API key | No | - |
| `SENDGRID_API_KEY` | SendGrid API key | No | - |
| `CONTACT_EMAIL` | Contact email address | Yes | info@nexmind.co.in |
| `SUPPORT_EMAIL` | Support email address | Yes | info@nexmind.co.in |
| `NEXT_PUBLIC_GA_ID` | Google Analytics ID | No | - |

## Deployment

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed deployment instructions.

### Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Click the button above
2. Import your repository
3. Configure environment variables
4. Deploy

## Code Quality

This project uses:

- **ESLint** for code linting
- **Prettier** for code formatting
- **TypeScript** for type checking
- **Husky** for pre-commit hooks (optional)

### Linting

```bash
npm run lint
```

### Formatting

```bash
npm run format
```

## CI/CD

GitHub Actions automatically runs on every push and pull request:

- ESLint checks
- Prettier formatting checks
- TypeScript type checking
- Build verification
- Tests (when available)

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a pull request

## License

ISC

## Contact

- Website: https://nexmind.ai
- Email: info@nexmind.co.in

## Support

For issues and questions, please open an issue on GitHub or contact info@nexmind.co.in
