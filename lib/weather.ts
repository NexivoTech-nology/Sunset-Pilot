export interface WeatherData {
  location: string
  temperature: number
  condition: string
  windSpeed: number
  windGust: number
  visibility: number
  humidity: number
  pressure: number
  ceiling: number
  flightConditions: 'VFR' | 'MVFR' | 'IFR' | 'LIFR'
  alerts: WeatherAlert[]
}

export interface WeatherAlert {
  title: string
  description: string
  severity: 'minor' | 'moderate' | 'severe' | 'extreme'
  start: string
  end: string
}

// Florida airport coordinates for realistic weather data
const FLORIDA_AIRPORTS = [
  { name: 'Orlando International', lat: 28.4312, lon: -81.3081, code: 'MCO' },
  { name: 'Tampa International', lat: 27.9756, lon: -82.5332, code: 'TPA' },
  { name: 'Miami International', lat: 25.7959, lon: -80.2870, code: 'MIA' },
  { name: 'Jacksonville International', lat: 30.4941, lon: -81.6879, code: 'JAX' },
  { name: 'Fort Lauderdale', lat: 26.0742, lon: -80.1506, code: 'FLL' }
]

// Mock weather data for demo purposes
function getMockWeatherData(): WeatherData {
  const airport = FLORIDA_AIRPORTS[Math.floor(Math.random() * FLORIDA_AIRPORTS.length)]
  const conditions = ['Clear', 'Partly Cloudy', 'Overcast', 'Light Rain', 'Thunderstorms', 'Fog', 'Haze']
  const condition = conditions[Math.floor(Math.random() * conditions.length)]
  
  // Generate realistic Florida weather
  const temperature = Math.round(65 + Math.random() * 25) // 65-90°F typical Florida range
  const windSpeed = Math.round(5 + Math.random() * 20) // 5-25 knots
  const windGust = windSpeed + Math.round(Math.random() * 10)
  const visibility = condition === 'Fog' ? Math.round(1 + Math.random() * 4) : 
                    condition === 'Thunderstorms' ? Math.round(3 + Math.random() * 4) : 
                    10 // statute miles
  const humidity = Math.round(60 + Math.random() * 35) // 60-95% typical Florida
  const pressure = Math.round(2980 + Math.random() * 60) // millibars
  const ceiling = condition === 'Clear' ? 10000 :
                  condition === 'Partly Cloudy' ? 5000 + Math.round(Math.random() * 3000) :
                  condition === 'Overcast' ? 2000 + Math.round(Math.random() * 2000) :
                  condition === 'Fog' ? 100 + Math.round(Math.random() * 400) :
                  1000 + Math.round(Math.random() * 2000) // feet AGL

  // Determine flight conditions based on weather
  let flightConditions: 'VFR' | 'MVFR' | 'IFR' | 'LIFR'
  if (visibility >= 5 && ceiling >= 3000) {
    flightConditions = 'VFR'
  } else if (visibility >= 3 && ceiling >= 1000) {
    flightConditions = 'MVFR'
  } else if (visibility >= 1 && ceiling >= 500) {
    flightConditions = 'IFR'
  } else {
    flightConditions = 'LIFR'
  }

  // Generate alerts based on conditions
  const alerts: WeatherAlert[] = []
  if (windSpeed > 20) {
    alerts.push({
      title: 'High Wind Advisory',
      description: `Strong winds of ${windSpeed} knots with gusts to ${windGust} knots expected. Exercise caution during takeoff and landing.`,
      severity: windSpeed > 25 ? 'moderate' : 'minor',
      start: new Date().toISOString(),
      end: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString() // 6 hours from now
    })
  }
  
  if (condition === 'Thunderstorms') {
    alerts.push({
      title: 'Thunderstorm Warning',
      description: 'Thunderstorms in the area. Avoid flying in or near convective activity.',
      severity: 'severe',
      start: new Date().toISOString(),
      end: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString()
    })
  }
  
  if (condition === 'Fog' || visibility < 3) {
    alerts.push({
      title: 'Low Visibility Alert',
      description: `Reduced visibility of ${visibility} miles reported. IFR conditions likely.`,
      severity: visibility < 1 ? 'severe' : 'moderate',
      start: new Date().toISOString(),
      end: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString()
    })
  }

  return {
    location: `${airport.name} (${airport.code})`,
    temperature,
    condition,
    windSpeed,
    windGust,
    visibility,
    humidity,
    pressure,
    ceiling,
    flightConditions,
    alerts
  }
}

// Real weather function (requires API key)
export async function getRealWeatherData(apiKey?: string): Promise<WeatherData> {
  // For demo purposes, return mock data
  // In production, you would call a real weather API here
  return getMockWeatherData()
}

// Simulated real-time updates
export async function getWeatherUpdates(): Promise<WeatherData> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500))
  return getMockWeatherData()
}

// Flight condition colors
export const getFlightConditionColor = (condition: string) => {
  switch (condition) {
    case 'VFR': return 'text-green-600 bg-green-50'
    case 'MVFR': return 'text-blue-600 bg-blue-50'
    case 'IFR': return 'text-red-600 bg-red-50'
    case 'LIFR': return 'text-purple-600 bg-purple-50'
    default: return 'text-gray-600 bg-gray-50'
  }
}

// Alert severity colors
export const getAlertSeverityColor = (severity: string) => {
  switch (severity) {
    case 'minor': return 'border-yellow-200 bg-yellow-50 text-yellow-800'
    case 'moderate': return 'border-orange-200 bg-orange-50 text-orange-800'
    case 'severe': return 'border-red-200 bg-red-50 text-red-800'
    case 'extreme': return 'border-purple-200 bg-purple-50 text-purple-800'
    default: return 'border-gray-200 bg-gray-50 text-gray-800'
  }
}
