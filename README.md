# RationaleAI - Kids-Friendly Bias Detection Platform

A friendly, educational web platform that helps students (ages 15-18) understand bias, stereotypes, and one-sided narratives in digital content through character-guided explanations.

## Features

- **Multiple Input Methods**: Text, YouTube videos, PDF documents, and images
- **Character-Guided Learning**: Friendly owl and fox characters explain concepts
- **Mock AI Analysis**: Keyword-based detection with pre-written educational responses
- **Kid-Friendly UI**: Bright colors, rounded edges, and playful animations
- **Session-Only Data**: No storage beyond the session for safety
- **Responsive Design**: Works on desktop, tablet, and mobile

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom theme
- **Animations**: Framer Motion & Lottie (placeholder emojis for MVP)
- **File Processing**:
  - PDF: pdf-parse
  - Images: tesseract.js (OCR)
  - YouTube: youtube-caption-extractor

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd rationaleAi
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
rationaleAi/
├── app/
│   ├── page.tsx              # Home page
│   ├── analyze/page.tsx      # Main analysis flow
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── api/                  # API routes
│       ├── analyze/          # AI analysis endpoint
│       ├── extract-pdf/      # PDF text extraction
│       ├── extract-image/    # Image OCR
│       └── extract-youtube/  # YouTube transcript
├── components/
│   ├── ui/                   # Reusable UI components
│   ├── input/                # Input method components
│   ├── characters/           # Character animation components
│   └── results/              # Results display components
├── hooks/
│   └── useAnalysis.ts        # Analysis state management
├── lib/
│   ├── extractors/           # Text extraction services
│   └── ai/                   # Mock AI service
└── types/                    # TypeScript type definitions
```

## How It Works

### 1. Input
Users can submit content in four ways:
- **Text**: Paste or type directly
- **YouTube**: Provide a video URL
- **PDF**: Upload a document
- **Image**: Upload an image with text

### 2. Extraction
Based on the input method:
- Text is used directly
- YouTube videos have transcripts extracted
- PDFs have text parsed
- Images undergo OCR processing

### 3. Analysis
The mock AI service:
- Detects keywords indicating bias, emotion, or balance
- Returns pre-written educational responses
- Assigns a tone level (1-5 scale)

### 4. Results
Character-guided explanations show:
- What bias was detected
- Simple language explanation
- Why it matters ethically
- Suggestions for finding balanced views

## Mock AI Categories

The system detects four categories:

1. **Opinionated**: Contains strong opinion words (best, worst, amazing, terrible)
2. **Emotional**: Uses emotional language (shocking, devastating, incredible)
3. **Balanced**: Shows multiple viewpoints (however, on the other hand)
4. **Default**: Generic response for other content

## Upgrading to Real AI

To integrate a real AI service (OpenAI, Anthropic, etc.):

1. Add API key to environment variables:
```env
OPENAI_API_KEY=your_key_here
```

2. Update `lib/ai/ai-service.ts` to call the real API
3. Format responses to match the `AnalysisResult` interface

## Character Animations

Currently using emoji placeholders (🦉, 🦊). To use real Lottie animations:

1. Download from [LottieFiles.com](https://lottiefiles.com)
2. Place JSON files in `public/animations/`
3. Update `components/characters/Character.tsx` (instructions in file)

## Safety & Privacy

- No data storage beyond session (React state only)
- No cookies or localStorage for content
- No personal profiling
- Non-judgmental, educational tone
- No website crawling/scraping

## Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

### Testing the Application

1. **Text Analysis**:
   - Use text with words like "amazing" or "terrible" to trigger opinionated response
   - Use "shocking" or "devastating" for emotional response
   - Use "however" and "on the other hand" for balanced response

2. **YouTube**: Test with videos that have English captions

3. **PDF**: Upload a PDF with text content (max 10MB)

4. **Image**: Upload JPG/PNG with visible text (max 5MB)

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel dashboard
3. Deploy (automatic configuration for Next.js)

### Environment Variables

No environment variables required for MVP (mock AI only)

## Future Enhancements

- [ ] Real AI integration (OpenAI/Anthropic)
- [ ] Actual Lottie character animations
- [ ] User accounts and analysis history
- [ ] Comparison feature (analyze multiple sources)
- [ ] Educational resources and lesson plans
- [ ] Teacher dashboard
- [ ] Multi-language support

## Contributing

This is an educational MVP project. Contributions welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For questions or issues, please open a GitHub issue.

---

Built with ❤️ for educational purposes
