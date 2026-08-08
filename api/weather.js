// api/weather.js
// Función serverless de Vercel. Corre en el servidor, nunca en el navegador.
// Hace de intermediario con OpenWeatherMap para que la API key no viaje al cliente.
// Devuelve exactamente el mismo JSON que OpenWeatherMap, así el front-end
// (main.js) no tiene que cambiar cómo lee los datos (datos.name, datos.main.temp, etc).

export default async function handler(req, res) {
  const API_KEY = process.env.OPENWEATHER_API_KEY;

  if (!API_KEY) {
    return res.status(500).json({
      cod: 500,
      message: "Falta OPENWEATHER_API_KEY en las variables de entorno del servidor."
    });
  }

  const { city } = req.query;

  if (!city) {
    return res.status(400).json({ cod: 400, message: "Falta el parámetro 'city'." });
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
    city
  )}&units=metric&lang=es&appid=${API_KEY}`;

  try {
    const respuesta = await fetch(url);
    const datos = await respuesta.json();
    return res.status(respuesta.status).json(datos);
  } catch (error) {
    return res.status(502).json({ cod: 502, message: "Error al conectar con OpenWeatherMap." });
  }
}