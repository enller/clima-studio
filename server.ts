import express from 'express';
import http from 'http';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Initialize GoogleGenAI client according to AI Studio guidelines
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Endpoint for AI Weather Advice (protected by client-side rewarded ad)
app.post('/api/weather-advice', async (req, res) => {
  try {
    const {
      city,
      country,
      temperature,
      apparentTemperature,
      humidity,
      windSpeed,
      uvIndex,
      rainProbability,
      condition,
    } = req.body;

    if (!city) {
      return res.status(400).json({ error: 'Faltan datos de la ciudad.' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(400).json({
        error:
          'La clave GEMINI_API_KEY no está configurada. Por favor, selecciona o añade tu clave en el panel Settings > Secrets de Google AI Studio.',
      });
    }

    const prompt = `Actúa como el asistente meteorológico inteligente de la aplicación 'Clima Al Instante'.
Analiza el siguiente reporte del clima en ${city}${country ? `, ${country}` : ''}:
- Condición meteorológica: ${condition || 'Desconocido'}
- Temperatura actual: ${temperature}°C (Sensación térmica: ${apparentTemperature}°C)
- Humedad: ${humidity}%
- Viento: ${windSpeed} km/h
- Probabilidad de lluvia: ${rainProbability}%
- Índice UV: ${uvIndex}

IMPORTANTE: Responde en español exactamente en MÁXIMO 3 LÍNEAS numeradas (1, 2, 3), sin introducciones ni despedidas:
1. Ropa recomendada para hoy (telas, prendas o calzado específico).
2. Precauciones ante lluvia o radiación solar (paraguas, lentes, bloqueador, hidratación).
3. El mejor horario del día para actividades o deportes al aire libre según las condiciones.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite-preview',
      contents: prompt,
    });

    const adviceText = response.text?.trim() || '';

    if (!adviceText) {
      return res.status(500).json({
        error: 'No se recibió respuesta del modelo Gemini. Inténtalo de nuevo.',
      });
    }

    return res.json({ advice: adviceText });
  } catch (error: any) {
    console.error('Error in /api/weather-advice:', error);
    const errString = error?.message || String(error);

    if (errString.includes('403') || errString.includes('PERMISSION_DENIED') || errString.includes('insufficient authentication scopes')) {
      return res.status(403).json({
        error:
          'Permiso denegado al invocar Gemini API. Por favor, verifica o selecciona una API Key válida en el panel Settings > Secrets de Google AI Studio.',
      });
    }

    if (errString.includes('429') || errString.includes('RESOURCE_EXHAUSTED')) {
      return res.status(429).json({
        error:
          'Límite de solicitudes de IA alcanzado temporalmente. Por favor, espera unos momentos antes de reintentar.',
      });
    }

    return res.status(500).json({
      error: error?.message || 'Error al comunicarse con el asistente de IA. Inténtalo de nuevo.',
    });
  }
});

// Setup Vite in development or serve static files in production
async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';
  const httpServer = http.createServer(app);

  if (isProduction) {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Clima Studio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
