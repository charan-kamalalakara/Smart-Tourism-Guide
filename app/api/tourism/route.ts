import { streamText } from "ai"
import { geocodingTool, weatherTool, placesTool } from "@/lib/tourism-tools"

export const maxDuration = 30

export async function POST(req: Request) {
  const { query } = await req.json()

  try {
    const result = streamText({
      model: "openai/gpt-4-turbo",
      system: `You are a helpful tourism assistant. When a user mentions a place:
1. First geocode the place to get coordinates using the geocoding tool
2. Then fetch weather information using the weather tool
3. Finally suggest tourist attractions using the places tool

Always use all available tools to provide comprehensive information.
Format attractions as a bulleted list when showing them.
If the place doesn't exist, politely inform the user.
Be conversational and helpful.`,
      prompt: query,
      tools: {
        geocoding: geocodingTool,
        weather: weatherTool,
        places: placesTool,
      },
      maxSteps: 10,
    })

    return result.toTextStreamResponse()
  } catch (error) {
    console.error("[v0] Error in tourism API:", error)
    return new Response("Error processing request", { status: 500 })
  }
}
