import { tool } from "ai"
import { z } from "zod"

// Geocoding Tool - Get coordinates from place name using Nominatim API
export const geocodingTool = tool({
  description: "Convert a place name to geographic coordinates (latitude, longitude)",
  inputSchema: z.object({
    placeName: z.string().describe("The name of the place to geocode"),
  }),
  execute: async ({ placeName }) => {
    try {
      console.log("[v0] Geocoding place:", placeName)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(placeName)}&format=json&limit=1`,
        {
          headers: {
            "User-Agent": "TourismAI/1.0",
          },
        },
      )
      const data = await response.json()

      if (!data || data.length === 0) {
        return { error: `Location "${placeName}" not found. Please try another place.` }
      }

      const result = data[0]
      console.log("[v0] Geocoding result:", result.display_name)
      return {
        place: result.name,
        latitude: Number.parseFloat(result.lat),
        longitude: Number.parseFloat(result.lon),
        displayName: result.display_name,
      }
    } catch (error) {
      console.error("[v0] Geocoding error:", error)
      return { error: `Failed to find location "${placeName}"` }
    }
  },
})

// Weather Tool - Get current weather using Open-Meteo API
export const weatherTool = tool({
  description: "Get current weather and forecast information for a location",
  inputSchema: z.object({
    latitude: z.number().describe("Latitude coordinate"),
    longitude: z.number().describe("Longitude coordinate"),
  }),
  execute: async ({ latitude, longitude }) => {
    try {
      console.log("[v0] Fetching weather for:", latitude, longitude)
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code&daily=precipitation_probability_max&timezone=auto`,
      )
      const data = await response.json()

      if (!data || !data.current) {
        return { error: "Failed to fetch weather data" }
      }

      const current = data.current
      const daily = data.daily
      const rainProbability = daily?.precipitation_probability_max?.[0] || 0

      console.log("[v0] Weather data retrieved:", current.temperature_2m, "°C")
      return {
        temperature: Math.round(current.temperature_2m),
        humidity: current.relative_humidity_2m,
        precipitation: current.precipitation,
        rainProbability: Math.round(rainProbability),
      }
    } catch (error) {
      console.error("[v0] Weather fetch error:", error)
      return { error: "Failed to fetch weather data" }
    }
  },
})

// Places/Attractions Tool - Get tourist attractions using Overpass API
export const placesTool = tool({
  description: "Get up to 5 tourist attractions near a location",
  inputSchema: z.object({
    latitude: z.number().describe("Latitude coordinate"),
    longitude: z.number().describe("Longitude coordinate"),
  }),
  execute: async ({ latitude, longitude }) => {
    try {
      console.log("[v0] Fetching attractions for:", latitude, longitude)

      // Overpass API query for tourist attractions
      const bbox = `${latitude - 0.05},${longitude - 0.05},${latitude + 0.05},${longitude + 0.05}`
      const query = `[bbox:${bbox}];(node["tourism"](${bbox});way["tourism"](${bbox});relation["tourism"](${bbox}););out center 5;`

      const response = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        body: query,
      })

      if (!response.ok) {
        console.error("[v0] Overpass API error:", response.status)
        return { places: [], message: "Could not fetch attractions for this location" }
      }

      const data = await response.json()

      if (!data.elements || data.elements.length === 0) {
        return { places: [], message: "No tourist attractions found nearby" }
      }

      const places = data.elements.slice(0, 5).map((element: any) => {
        const tags = element.tags || {}
        return {
          name: tags.name || "Unnamed Attraction",
          type: tags.tourism || "attraction",
        }
      })

      console.log("[v0] Found attractions:", places.length)
      return { places }
    } catch (error) {
      console.error("[v0] Places fetch error:", error)
      return { places: [], message: "Failed to fetch attractions" }
    }
  },
})
