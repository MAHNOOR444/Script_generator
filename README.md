# 🎬 AI Video Creator - Hackathon Project

An AI-powered video and animation script generator that creates professional, production-ready scripts in seconds.

## Features

✨ **AI-Powered Script Generation**
- Uses OpenAI GPT-5 for intelligent, creative script writing
- Generates structured video scripts with scene-by-scene breakdown

🎨 **Customizable Options**
- Multiple style options: Cinematic, Minimalist, Animated, Documentary, Comedy
- Tone selection: Dramatic, Inspiring, Entertaining, Professional, Humorous
- Adjustable video duration (15-120 seconds)

🚀 **Modern Interface**
- Beautiful, sleek dark theme with purple/pink gradient accents
- Smooth animations with Framer Motion
- Responsive design that works on all devices

💾 **Export Functionality**
- Copy scripts to clipboard with one click
- Download scripts as text files
- Quick reset to start new projects

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **AI**: Vercel AI SDK 6 with OpenAI GPT-5
- **Styling**: Tailwind CSS + Framer Motion
- **Runtime**: TypeScript

## Getting Started

1. **Install dependencies**:
   ```bash
   pnpm install
   ```

2. **Set up environment variables**:
   - Add your `OPENAI_API_KEY` to `.env.local`

3. **Run the development server**:
   ```bash
   pnpm dev
   ```

4. **Open** [http://localhost:3000](http://localhost:3000) in your browser

## How It Works

1. Enter your video concept/idea
2. Select video duration (15-120 seconds)
3. Choose style and tone
4. Click "Generate Script"
5. AI generates a professional, production-ready script
6. Copy or download the script

## Script Output Format

Each generated script includes:
- **Scene numbers** with timing
- **Visual descriptions** for video/animation
- **Dialogue and narration** content
- **Animation/effects suggestions**
- **Music and sound** recommendations

## Hackathon Highlights

🏆 **Why This Wins**:
- **Fast**: Generated scripts in real-time
- **Professional**: Production-quality output
- **Versatile**: Works for any video type
- **User-Friendly**: Intuitive, beautiful UI
- **Powerful AI**: GPT-5 powered creativity
- **Instant Export**: Ready to use in production

## Deployment

Deploy to Vercel with one click:

```bash
vercel deploy
```

## Future Enhancements

- Video preview generation
- Multiple export formats (PDF, SRT, EDL)
- Script history and favorites
- Collaboration features
- Real-time video rendering
- Music and stock footage integration

---

Built with ❤️ for the hackathon using Vercel AI SDK and Next.js
