# Cotizador de Criptomonedas

Aplicación web desarrollada con React y TypeScript para consultar precios y datos diarios de las principales criptomonedas en distintas monedas fiduciarias.

## Tecnologías

- React
- TypeScript
- Vite
- Zustand
- Zod
- Axios
- Netlify Functions
- CoinGecko Demo API

## Características

- Consulta de las 20 criptomonedas con mayor capitalización.
- Cotización en dólares, soles, pesos mexicanos, euros y libras esterlinas.
- Precio actual, máximo y mínimo diario.
- Variación porcentual de las últimas 24 horas.
- Integración segura mediante una función serverless.
- Validación de respuestas con Zod.
- Manejo visual de carga y errores.

## Desarrollo local

```bash
npm install
```

Crea un archivo `.env` basado en `.env.example`:

```env
COINGECKO_API_KEY=tu_clave_demo_de_coingecko
```

Ejecuta el entorno completo con Netlify CLI:

```bash
npx netlify-cli dev
```

La aplicación estará disponible normalmente en `http://localhost:8888`.

## Despliegue

El frontend y la función serverless están preparados para Netlify. En producción debe configurarse la variable privada `COINGECKO_API_KEY`.

La clave nunca debe utilizar el prefijo `VITE_`, porque eso la expondría en el navegador.

## Autor

Daniel Estrada — [Crowlley2001](https://github.com/Crowlley2001)
