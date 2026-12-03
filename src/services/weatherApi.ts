import {
  CityLocation,
  ConditionInfo,
  DailyForecastItem,
  HourlyForecastItem,
  PracticalIndicators,
  WeatherData,
} from '../types/weather';

export const DEFAULT_CITY: CityLocation = {
  id: 'panama_default',
  name: 'Ciudad de Panamá',
  country: 'Panamá',
  admin1: 'Provincia de Panamá',
  latitude: 8.9824,
  longitude: -79.5199,
  timezone: 'America/Panama',
};

// Weather Code mapping to descriptive Spanish text, vibrant sky gradients, and glows
export function getConditionInfo(code: number, isDay: boolean = true): ConditionInfo {
  switch (code) {
    case 0:
      return {
        label: isDay ? 'Cielo despejado' : 'Noche despejada',
        description: isDay ? 'Soleado y despejado' : 'Cielo estrellado y despejado',
        iconName: isDay ? 'Sun' : 'Moon',
        bgGradient: isDay
          ? 'from-amber-300/45 via-sky-400/25 to-blue-500/30'
          : 'from-indigo-500/40 via-violet-600/25 to-blue-700/30',
        cardBg: isDay
          ? 'bg-gradient-to-br from-sky-400/25 via-white/15 to-amber-300/20'
          : 'bg-gradient-to-br from-indigo-500/25 via-white/10 to-violet-500/20',
        pageBg: isDay
          ? 'from-sky-400 via-blue-500 to-indigo-600'
          : 'from-indigo-900 via-blue-950 to-violet-950',
        orbTop: isDay ? 'bg-amber-300/55' : 'bg-indigo-400/40',
        orbBottom: isDay ? 'bg-cyan-300/45' : 'bg-violet-400/35',
        iconGlow: isDay ? 'bg-amber-300/50' : 'bg-indigo-400/45',
        isRainy: false,
        isSunny: isDay,
      };
    case 1:
      return {
        label: isDay ? 'Mayormente soleado' : 'Mayormente despejado',
        description: 'Pocas nubes dispersas',
        iconName: isDay ? 'SunMedium' : 'MoonStar',
        bgGradient: isDay
          ? 'from-amber-300/40 via-sky-400/25 to-cyan-500/25'
          : 'from-indigo-500/35 via-blue-700/25 to-violet-800/30',
        cardBg: isDay
          ? 'bg-gradient-to-br from-sky-400/25 via-white/15 to-amber-300/20'
          : 'bg-gradient-to-br from-indigo-500/25 via-white/10 to-sky-500/20',
        pageBg: isDay
          ? 'from-sky-400 via-cyan-500 to-blue-600'
          : 'from-indigo-900 via-slate-900 to-violet-950',
        orbTop: isDay ? 'bg-amber-300/50' : 'bg-sky-400/35',
        orbBottom: isDay ? 'bg-sky-200/45' : 'bg-indigo-400/35',
        iconGlow: isDay ? 'bg-amber-300/45' : 'bg-indigo-300/40',
        isRainy: false,
        isSunny: isDay,
      };
    case 2:
      return {
        label: 'Parcialmente nublado',
        description: 'Sol y nubes intercalados',
        iconName: isDay ? 'CloudSun' : 'CloudMoon',
        bgGradient: isDay
          ? 'from-sky-400/35 via-cyan-400/25 to-amber-300/25'
          : 'from-indigo-600/35 via-blue-800/25 to-slate-900/35',
        cardBg: isDay
          ? 'bg-gradient-to-br from-cyan-400/20 via-white/15 to-amber-200/20'
          : 'bg-gradient-to-br from-indigo-500/25 via-white/10 to-cyan-600/20',
        pageBg: isDay
          ? 'from-sky-500 via-cyan-600 to-blue-700'
          : 'from-indigo-900 via-blue-950 to-slate-900',
        orbTop: isDay ? 'bg-amber-200/40' : 'bg-cyan-400/30',
        orbBottom: isDay ? 'bg-teal-300/40' : 'bg-indigo-500/35',
        iconGlow: isDay ? 'bg-sky-300/45' : 'bg-indigo-400/40',
        isRainy: false,
        isSunny: false,
      };
    case 3:
      return {
        label: 'Nublado',
        description: 'Cielo totalmente cubierto',
        iconName: 'Cloud',
        bgGradient: isDay
          ? 'from-cyan-400/30 via-sky-500/25 to-indigo-500/30'
          : 'from-indigo-700/35 via-slate-800/30 to-blue-900/35',
        cardBg: isDay
          ? 'bg-gradient-to-br from-sky-400/20 via-white/15 to-teal-400/20'
          : 'bg-gradient-to-br from-slate-600/25 via-white/10 to-indigo-600/25',
        pageBg: isDay
          ? 'from-sky-600 via-blue-700 to-teal-700'
          : 'from-slate-800 via-indigo-950 to-blue-950',
        orbTop: isDay ? 'bg-cyan-300/40' : 'bg-sky-400/30',
        orbBottom: isDay ? 'bg-teal-300/35' : 'bg-indigo-400/30',
        iconGlow: 'bg-sky-300/40',
        isRainy: false,
        isSunny: false,
      };
    case 45:
    case 48:
      return {
        label: 'Niebla',
        description: 'Visibilidad reducida por niebla',
        iconName: 'CloudFog',
        bgGradient: 'from-teal-400/30 via-cyan-500/25 to-sky-600/30',
        cardBg: 'bg-gradient-to-br from-teal-400/20 via-white/15 to-sky-400/20',
        pageBg: isDay
          ? 'from-teal-600 via-cyan-700 to-slate-700'
          : 'from-teal-950 via-slate-900 to-indigo-950',
        orbTop: 'bg-teal-300/40',
        orbBottom: 'bg-cyan-300/35',
        iconGlow: 'bg-teal-300/40',
        isRainy: false,
        isSunny: false,
      };
    case 51:
    case 53:
    case 55:
      return {
        label: 'Llovizna',
        description: 'Llovizna continua o intermitente',
        iconName: 'CloudDrizzle',
        bgGradient: 'from-cyan-400/35 via-blue-500/30 to-teal-500/30',
        cardBg: 'bg-gradient-to-br from-cyan-400/25 via-white/15 to-blue-500/25',
        pageBg: isDay
          ? 'from-blue-600 via-cyan-600 to-teal-700'
          : 'from-blue-950 via-indigo-950 to-teal-950',
        orbTop: 'bg-cyan-300/45',
        orbBottom: 'bg-teal-300/40',
        iconGlow: 'bg-cyan-300/50',
        isRainy: true,
        isSunny: false,
      };
    case 56:
    case 57:
      return {
        label: 'Llovizna helada',
        description: 'Llovizna muy fría',
        iconName: 'CloudSnow',
        bgGradient: 'from-cyan-300/35 via-sky-500/25 to-indigo-600/30',
        cardBg: 'bg-gradient-to-br from-cyan-300/25 via-white/15 to-sky-500/20',
        pageBg: isDay
          ? 'from-cyan-600 via-sky-700 to-blue-800'
          : 'from-cyan-950 via-blue-950 to-indigo-950',
        orbTop: 'bg-cyan-200/45',
        orbBottom: 'bg-sky-300/40',
        iconGlow: 'bg-cyan-300/50',
        isRainy: true,
        isSunny: false,
      };
    case 61:
    case 63:
    case 65:
    case 80:
    case 81:
    case 82:
      return {
        label:
          code === 61
            ? 'Lluvia ligera'
            : code >= 80
            ? 'Chubascos de lluvia'
            : 'Lluvia fuerte',
        description:
          code === 61
            ? 'Lluvia leve en la zona'
            : code >= 80
            ? 'Chubascos intensos y repentinos'
            : 'Precipitaciones abundantes',
        iconName: 'CloudRain',
        bgGradient: 'from-blue-500/35 via-cyan-500/30 to-teal-400/30',
        cardBg: 'bg-gradient-to-br from-blue-500/25 via-white/15 to-cyan-400/25',
        pageBg: isDay
          ? 'from-blue-600 via-sky-700 to-teal-600'
          : 'from-blue-950 via-indigo-950 to-cyan-950',
        orbTop: 'bg-cyan-300/45',
        orbBottom: 'bg-blue-400/45',
        iconGlow: 'bg-sky-300/55',
        isRainy: true,
        isSunny: false,
      };
    case 66:
    case 67:
      return {
        label: 'Lluvia congelante',
        description: 'Lluvia gélida con riesgo de hielo',
        iconName: 'CloudSnow',
        bgGradient: 'from-cyan-400/35 via-blue-600/30 to-indigo-700/35',
        cardBg: 'bg-gradient-to-br from-cyan-400/25 via-white/15 to-blue-600/20',
        pageBg: 'from-cyan-700 via-blue-800 to-indigo-900',
        orbTop: 'bg-cyan-300/45',
        orbBottom: 'bg-sky-400/40',
        iconGlow: 'bg-cyan-300/50',
        isRainy: true,
        isSunny: false,
      };
    case 71:
    case 73:
    case 75:
    case 77:
    case 85:
    case 86:
      return {
        label: code >= 85 ? 'Chubascos de nieve' : 'Nevada',
        description: code >= 85 ? 'Chubascos con aguanieve o nieve' : 'Caída de nieve',
        iconName: 'Snowflake',
        bgGradient: 'from-sky-300/35 via-cyan-400/25 to-indigo-500/30',
        cardBg: 'bg-gradient-to-br from-sky-300/25 via-white/20 to-indigo-400/20',
        pageBg: isDay
          ? 'from-sky-500 via-blue-600 to-indigo-700'
          : 'from-indigo-900 via-blue-950 to-slate-900',
        orbTop: 'bg-white/40',
        orbBottom: 'bg-cyan-300/40',
        iconGlow: 'bg-cyan-200/55',
        isRainy: false,
        isSunny: false,
      };
    case 95:
    case 96:
    case 99:
      return {
        label: code === 95 ? 'Tormenta eléctrica' : 'Tormenta con granizo',
        description:
          code === 95 ? 'Actividad eléctrica con lluvia' : 'Tormenta severa con posible granizo',
        iconName: 'CloudLightning',
        bgGradient: 'from-violet-500/40 via-indigo-500/30 to-cyan-500/30',
        cardBg: 'bg-gradient-to-br from-violet-500/25 via-white/15 to-indigo-500/25',
        pageBg: 'from-indigo-800 via-violet-900 to-blue-950',
        orbTop: 'bg-fuchsia-400/40',
        orbBottom: 'bg-cyan-400/40',
        iconGlow: 'bg-violet-400/55',
        isRainy: true,
        isSunny: false,
      };
    default:
      return {
        label: 'Variable',
        description: 'Condiciones variables',
        iconName: isDay ? 'SunMedium' : 'Moon',
        bgGradient: 'from-sky-400/35 via-cyan-400/25 to-indigo-500/30',
        cardBg: 'bg-gradient-to-br from-sky-400/20 via-white/15 to-indigo-400/20',
        pageBg: isDay
          ? 'from-sky-500 via-blue-600 to-indigo-700'
          : 'from-indigo-900 via-blue-950 to-violet-950',
        orbTop: 'bg-amber-300/40',
        orbBottom: 'bg-cyan-300/40',
        iconGlow: 'bg-sky-300/45',
        isRainy: false,
        isSunny: isDay,
      };
  }
}

// Calculate Practical Indicators (100% Local Logic)
export function calculatePracticalIndicators(
  currentPrecip: number,
  weatherCode: number,
  maxRainProbNextHours: number,
  humidity: number,
  uvIndex: number
): PracticalIndicators {
  // 1. ¿Llevar paraguas?
  const isRainCode = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(weatherCode);
  const umbrellaNeeded = isRainCode || currentPrecip > 0.1 || maxRainProbNextHours >= 30;

  const umbrella: PracticalIndicators['umbrella'] = {
    needed: umbrellaNeeded,
    title: '¿Llevar paraguas?',
    description: umbrellaNeeded
      ? `Probabilidad de lluvia del ${Math.round(maxRainProbNextHours)}%. Mantente protegido.`
      : `Baja probabilidad de lluvia (${Math.round(maxRainProbNextHours)}%). Desplázate con tranquilidad.`,
    badge: umbrellaNeeded ? 'Sí, indispensable' : 'No es necesario',
    icon: umbrellaNeeded ? 'umbrella' : 'sun',
    colorScheme: umbrellaNeeded ? 'warning' : 'success',
  };

  // 2. ¿Buen día para lavar ropa / auto?
  const isWashGood = !umbrellaNeeded && maxRainProbNextHours < 25 && humidity < 82 && !isRainCode;

  const washLaundryCar: PracticalIndicators['washLaundryCar'] = {
    good: isWashGood,
    title: '¿Lavar ropa o auto?',
    description: isWashGood
      ? 'Ambiente seco y favorable. Tu ropa y auto secarán sin riesgo de lluvia.'
      : 'Riesgo de precipitaciones o alta humedad ambiental. Mejor esperar.',
    badge: isWashGood ? 'Sí, buen momento' : 'No recomendado',
    icon: isWashGood ? 'sparkles' : 'cloud-rain',
    colorScheme: isWashGood ? 'success' : 'danger',
  };

  // 3. Nivel de radiación UV
  let level: PracticalIndicators['uv']['level'] = 'Bajo';
  let badge = 'Bajo (0 - 2)';
  let desc = 'Riesgo mínimo. Puedes disfrutar al aire libre de forma segura.';
  let rec = 'No se requiere protección especial, excepto si tienes piel muy sensible.';
  let colorScheme: PracticalIndicators['uv']['colorScheme'] = 'green';

  const roundedUv = Math.max(0, Math.round(uvIndex * 10) / 10);

  if (roundedUv >= 11) {
    level = 'Extremo';
    badge = `Extremo (${roundedUv})`;
    desc = 'Riesgo extremo de daño solar. Peligro de quemaduras en pocos minutos.';
    rec = 'Evita la exposición directa entre 10 am y 4 pm. Permanece bajo sombra.';
    colorScheme = 'purple';
  } else if (roundedUv >= 8) {
    level = 'Muy Alto';
    badge = `Muy Alto (${roundedUv})`;
    desc = 'Riesgo muy alto de quemaduras solares. Daño acelerado en piel y ojos.';
    rec = 'Usa protector solar SPF 50+, sombrero ancho, gafas de sol y ropa protectora.';
    colorScheme = 'red';
  } else if (roundedUv >= 6) {
    level = 'Alto';
    badge = `Alto (${roundedUv})`;
    desc = 'Radiación alta. Se requiere protección durante actividades al exterior.';
    rec = 'Aplica bloqueador solar cada 2 horas, usa lentes oscuros y busca sombra al mediodía.';
    colorScheme = 'orange';
  } else if (roundedUv >= 3) {
    level = 'Moderado';
    badge = `Moderado (${roundedUv})`;
    desc = 'Radiación moderada. Exposición prolongada puede provocar quemaduras leves.';
    rec = 'Lleva sombrero o gorra y bloqueador solar para actividades prolongadas.';
    colorScheme = 'yellow';
  }

  const uv: PracticalIndicators['uv'] = {
    value: roundedUv,
    level,
    description: desc,
    badge,
    recommendation: rec,
    colorScheme,
  };

  return { umbrella, washLaundryCar, uv };
}

// Search cities using Open-Meteo Geocoding API
export async function searchCities(query: string): Promise<CityLocation[]> {
  if (!query || query.trim().length < 2) return [];

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    query.trim()
  )}&count=6&language=es&format=json`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Error al buscar ciudades en el servicio de geocodificación.');
  }

  const data = await response.json();
  if (!data.results || !Array.isArray(data.results)) {
    return [];
  }

  return data.results.map((item: any) => ({
    id: item.id || `${item.latitude}_${item.longitude}`,
    name: item.name,
    country: item.country || '',
    admin1: item.admin1 || '',
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: item.timezone,
  }));
}

// Reverse geocode coords using free BigDataCloud API with fallback
export async function reverseGeocodeCoords(latitude: number, longitude: number): Promise<CityLocation> {
  try {
    const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=es`;
    const response = await fetch(url);
    if (response.ok) {
      const data = await response.json();
      const name = data.locality || data.city || data.principalSubdivision || 'Mi ubicación actual';
      const country = data.countryName || '';
      const admin1 = data.principalSubdivision || '';
      return {
        id: `gps_${latitude.toFixed(4)}_${longitude.toFixed(4)}`,
        name,
        country,
        admin1,
        latitude,
        longitude,
      };
    }
  } catch (err) {
    console.warn('Reverse geocoding network error, using fallback:', err);
  }

  return {
    id: `gps_${latitude.toFixed(4)}_${longitude.toFixed(4)}`,
    name: 'Mi ubicación actual',
    country: '',
    latitude,
    longitude,
  };
}

// Fetch comprehensive weather data from Open-Meteo
export async function fetchWeatherData(city: CityLocation): Promise<WeatherData> {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&hourly=temperature_2m,precipitation_probability,weather_code,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max&timezone=auto&forecast_days=7`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('No se pudo obtener el pronóstico del clima. Por favor, intenta de nuevo.');
  }

  const data = await response.json();
  const current = data.current;
  const hourly = data.hourly;
  const daily = data.daily;

  if (!current || !hourly || !daily) {
    throw new Error('Datos de clima incompletos.');
  }

  // Find index of current hour in hourly forecast
  const currentTimeIso = current.time; // e.g. "2026-12-01T16:00"
  let startIndex = hourly.time.findIndex((t: string) => t >= currentTimeIso);
  if (startIndex === -1) startIndex = 0;

  // Next 12 hours forecast
  const next12Hours: HourlyForecastItem[] = [];
  const hoursCount = Math.min(12, hourly.time.length - startIndex);

  for (let i = 0; i < hoursCount; i++) {
    const idx = startIndex + i;
    const timeStr = hourly.time[idx];
    const dateObj = new Date(timeStr);
    const hourLabel = i === 0 ? 'Ahora' : `${dateObj.getHours().toString().padStart(2, '0')}:00`;

    next12Hours.push({
      time: timeStr,
      hourLabel,
      temperature: Math.round(hourly.temperature_2m[idx]),
      precipitationProbability: hourly.precipitation_probability ? hourly.precipitation_probability[idx] ?? 0 : 0,
      weatherCode: hourly.weather_code[idx],
      uvIndex: hourly.uv_index ? Math.round((hourly.uv_index[idx] ?? 0) * 10) / 10 : 0,
    });
  }

  // Calculate maximum rain probability in the upcoming 12 hours
  const maxRainProbNextHours = next12Hours.reduce(
    (max, item) => Math.max(max, item.precipitationProbability),
    0
  );

  // Current UV index: from current hour index or 0
  const currentUvIndex = hourly.uv_index ? hourly.uv_index[startIndex] ?? 0 : 0;
  const currentPrecipProb = next12Hours[0]?.precipitationProbability ?? 0;

  // 7 days daily forecast
  const daysOfWeek = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const dailyForecast: DailyForecastItem[] = [];

  for (let i = 0; i < daily.time.length; i++) {
    const dateStr = daily.time[i];
    const [year, month, day] = dateStr.split('-').map(Number);
    const dateObj = new Date(year, month - 1, day);
    const dayName = i === 0 ? 'Hoy' : i === 1 ? 'Mañana' : daysOfWeek[dateObj.getDay()];
    const fullDateLabel = `${day}/${month}`;

    dailyForecast.push({
      date: dateStr,
      dayName,
      fullDateLabel,
      tempMax: Math.round(daily.temperature_2m_max[i]),
      tempMin: Math.round(daily.temperature_2m_min[i]),
      precipitationProbabilityMax: daily.precipitation_probability_max ? daily.precipitation_probability_max[i] ?? 0 : 0,
      weatherCode: daily.weather_code[i],
      uvIndexMax: daily.uv_index_max ? Math.round((daily.uv_index_max[i] ?? 0) * 10) / 10 : 0,
    });
  }

  // Calculate 3 practical indicators locally
  const indicators = calculatePracticalIndicators(
    current.precipitation ?? 0,
    current.weather_code,
    maxRainProbNextHours,
    current.relative_humidity_2m ?? 50,
    currentUvIndex
  );

  return {
    city,
    current: {
      time: current.time,
      temperature: Math.round(current.temperature_2m),
      apparentTemperature: Math.round(current.apparent_temperature),
      humidity: Math.round(current.relative_humidity_2m),
      windSpeed: Math.round(current.wind_speed_10m),
      uvIndex: Math.round(currentUvIndex * 10) / 10,
      precipitation: current.precipitation ?? 0,
      precipitationProbability: currentPrecipProb,
      weatherCode: current.weather_code,
      isDay: Boolean(current.is_day),
    },
    hourly: next12Hours,
    daily: dailyForecast,
    indicators,
    lastUpdated: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
  };
}
