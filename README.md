# Multi-Agent Tourism Planning System

A sophisticated AI-powered tourism planning system that helps users discover attractions and check weather conditions for any destination in the world.

## Features

- **Weather Agent**: Real-time weather data and forecasts using Open-Meteo API
- **Places Agent**: Discover up to 5 tourist attractions using Overpass API
- **Geocoding**: Automatic location detection using Nominatim API
- **Multi-Agent Orchestration**: Parent AI agent coordinates child agents seamlessly
- **Real-time Streaming**: Chat-like interface with instant responses

## System Requirements

- **Node.js**: Version 18 or higher
- **npm**: Version 9 or higher (comes with Node.js)
- **Git**: For cloning the repository (optional)

## Installation Steps

### Step 1: Clone or Download the Project

\`\`\`bash
# Option A: Clone using Git
git clone <repository-url>
cd tourism-planner

# Option B: Extract if downloaded as ZIP
unzip tourism-planner.zip
cd tourism-planner
\`\`\`

### Step 2: Install Dependencies

\`\`\`bash
npm install
\`\`\`

This will install all required packages including Next.js, AI SDK, and other dependencies.

### Step 3: Set Up Environment Variables

Create a `.env.local` file in the root directory (it may already exist):

\`\`\`bash
# Copy the template if you don't have .env.local
cp .env.local.example .env.local
\`\`\`

The `.env.local` file should contain:

\`\`\`env
# AI Provider - Using Vercel AI Gateway (works with default)
NEXT_PUBLIC_API_URL=http://localhost:3000

# No additional API keys needed - all services are free
# Nominatim API: Free geocoding (OpenStreetMap)
# Open-Meteo API: Free weather data
# Overpass API: Free tourism data (OpenStreetMap)
\`\`\`

**Note**: These three APIs are completely free and don't require API keys. You can add them to `.env.local` if switching to premium versions later.

### Step 4: Run the Development Server

\`\`\`bash
npm run dev
\`\`\`

You should see output like:
\`\`\`
> next dev
  ▲ Next.js 16.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 2.3s
\`\`\`

### Step 5: Open in Browser

Open your web browser and navigate to:

\`\`\`
http://localhost:3000
\`\`\`

## How to Use

### Example 1: Get Recommendations
**Input**: "I'm going to Bangalore, let's plan my trip"

**Output**:
\`\`\`
In Bangalore it's currently 24°C with a chance of 35% to rain. 

These are the places you can visit:
- Lalbagh
- Sri Chamarajendra Park
- Bangalore Palace
- Bannerghatta National Park
- Jawaharlal Nehru Planetarium
\`\`\`

### Example 2: Check Weather Only
**Input**: "What's the temperature in Paris?"

**Output**:
\`\`\`
In Paris it's currently 12°C with a chance of 20% to rain.
\`\`\`

### Example 3: Get Attractions Only
**Input**: "What places can I visit in Tokyo?"

**Output**:
\`\`\`
In Tokyo you can visit:
- Senso-ji Temple
- Tokyo Tower
- Meiji Shrine
- Tsukiji Outer Market
- National Museum of Tokyo
\`\`\`

## Project Structure

\`\`\`
tourism-planner/
├── app/
│   ├── api/
│   │   └── tourism/
│   │       └── route.ts          # Main AI orchestration API
│   ├── page.tsx                   # Main UI interface
│   ├── layout.tsx                 # Layout configuration
│   └── globals.css                # Global styles
├── lib/
│   └── tourism-tools.ts           # Tool definitions (Weather, Places, Geocoding)
├── .env.local                      # Environment variables
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript configuration
└── next.config.mjs                 # Next.js configuration
\`\`\`

## API Integration Details

### Nominatim (Geocoding)
- **Purpose**: Convert place names to coordinates
- **API**: Free and public (no key required)
- **Rate Limit**: 1 request per second

### Open-Meteo (Weather)
- **Purpose**: Fetch current weather and forecasts
- **API**: Free and public (no key required)
- **Rate Limit**: 10,000 requests per day

### Overpass (Tourism Data)
- **Purpose**: Find tourist attractions and landmarks
- **API**: Free and public (no key required)
- **Data Source**: OpenStreetMap community data

## Troubleshooting

### Issue: Port 3000 Already in Use
\`\`\`bash
# Run on a different port
npm run dev -- -p 3001
# Then visit http://localhost:3001
\`\`\`

### Issue: Dependencies Not Installing
\`\`\`bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
\`\`\`

### Issue: "Cannot find module" Error
\`\`\`bash
# Ensure all dependencies are installed
npm install

# Clear Next.js cache
rm -rf .next
npm run dev
\`\`\`

### Issue: AI Response Takes Too Long
- Check internet connection
- Verify APIs are accessible
- Try a simpler query first

## Production Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "New Project" and import your repository
4. Add `.env.local` variables to Vercel project settings
5. Deploy with one click

\`\`\`bash
# Or deploy using Vercel CLI
npm i -g vercel
vercel
\`\`\`

### Deploy to Other Platforms

The project works on any Node.js hosting:
- Heroku
- Railway
- Render
- DigitalOcean
- AWS

## Performance Tips

1. **First Load**: May take 2-3 seconds while dependencies load
2. **Subsequent Queries**: Typically respond in 1-2 seconds
3. **Cache**: Browser caches responses automatically

## Technologies Used

- **Next.js 16**: Full-stack React framework with App Router
- **AI SDK (Vercel)**: Multi-agent orchestration and streaming
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **OpenStreetMap APIs**: Free geolocation and tourism data

## API Documentation

For more information about the underlying APIs:
- [Nominatim Documentation](https://nominatim.org/release-docs/latest/api/)
- [Open-Meteo Documentation](https://open-meteo.com/en/docs)
- [Overpass API Documentation](https://wiki.openstreetmap.org/wiki/Overpass_API)

## License

This project is open source and available under the MIT License.

## Support

If you encounter any issues:
1. Check the Troubleshooting section above
2. Verify all dependencies are installed: `npm install`
3. Clear cache: `rm -rf .next`
4. Restart the development server: `npm run dev`

## Next Steps

- Customize the UI in `app/page.tsx`
- Modify tool behavior in `lib/tourism-tools.ts`
- Add more agent capabilities as needed
- Deploy to production for live usage
"# Smart-Tourism-Guide" 
