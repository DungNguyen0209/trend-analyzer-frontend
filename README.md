# Trend Analyzer Frontend

Next.js frontend for trend analysis platform.

## Features

- Modern UI with TailwindCSS
- Real-time trend analysis
- Multi-field filtering
- AI-generated insights and briefs
- Responsive design

## Quick Start

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Set up environment:
```bash
cp .env.local.example .env.local
# Edit .env.local with your API URL
```

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

### Docker

```bash
docker build -t trend-analyzer-frontend .
docker run -p 3000:3000 trend-analyzer-frontend
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── TrendFilterForm.tsx    # Filter form
│   └── AnalysisResults.tsx    # Results display
├── services/
│   └── trendService.ts  # API client
├── types/
│   └── index.ts         # TypeScript types
└── lib/
    └── api.ts           # Axios instance
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript types

## Deployment

See `../trend-analyzer-infra` for Kubernetes deployment configuration.
