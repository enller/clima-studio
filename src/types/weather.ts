export interface CityLocation {
  id: string | number;
  name: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
}

export interface HourlyForecastItem {
  time: string;
  hourLabel: string;
  temperature: number;
  precipitationProbability: number;
  weatherCode: number;
  uvIndex: number;
}

export interface DailyForecastItem {
  date: string;
  dayName: string;
  fullDateLabel: string;
  tempMax: number;
  tempMin: number;
  precipitationProbabilityMax: number;
  weatherCode: number;
  uvIndexMax: number;
}

export interface PracticalIndicators {
  umbrella: {
    needed: boolean;
    title: string;
    description: string;
    badge: string;
    icon: 'umbrella' | 'sun';
    colorScheme: 'warning' | 'success';
  };
  washLaundryCar: {
    good: boolean;
    title: string;
    description: string;
    badge: string;
    icon: 'sparkles' | 'cloud-rain';
    colorScheme: 'success' | 'danger';
  };
  uv: {
    value: number;
    level: 'Bajo' | 'Moderado' | 'Alto' | 'Muy Alto' | 'Extremo';
    description: string;
    badge: string;
    recommendation: string;
    colorScheme: 'green' | 'yellow' | 'orange' | 'red' | 'purple';
  };
}

export interface WeatherData {
  city: CityLocation;
  current: {
    time: string;
    temperature: number;
    apparentTemperature: number;
    humidity: number;
    windSpeed: number;
    uvIndex: number;
    precipitation: number;
    precipitationProbability: number;
    weatherCode: number;
    isDay: boolean;
  };
  hourly: HourlyForecastItem[]; // Next 12 hours
  daily: DailyForecastItem[];   // 7 days
  indicators: PracticalIndicators;
  lastUpdated: string;
}

export interface ConditionInfo {
  label: string;
  description: string;
  iconName: string;
  bgGradient: string;
  cardBg: string;
  pageBg: string;
  orbTop: string;
  orbBottom: string;
  iconGlow: string;
  isRainy: boolean;
  isSunny: boolean;
}
