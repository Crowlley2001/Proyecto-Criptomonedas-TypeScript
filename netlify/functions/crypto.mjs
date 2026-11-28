const API_BASE_URL = 'https://api.coingecko.com/api/v3/'
const SUPPORTED_CURRENCIES = new Set(['USD', 'PEN', 'MXN', 'EUR', 'GBP'])

const json = (statusCode, body, cacheControl = 'no-store') => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': cacheControl
  },
  body: JSON.stringify(body)
})

const formatMoney = (value, currency) => new Intl.NumberFormat('es-PE', {
  style: 'currency',
  currency,
  maximumFractionDigits: value < 1 ? 6 : 2
}).format(value)

const fetchCoinGecko = async (pathname, searchParams) => {
  const apiKey = process.env.COINGECKO_API_KEY

  if (!apiKey) {
    throw new Error('COINGECKO_API_KEY no está configurada')
  }

  const url = new URL(pathname.replace(/^\//, ''), API_BASE_URL)
  Object.entries(searchParams).forEach(([key, value]) => url.searchParams.set(key, value))

  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'x-cg-demo-api-key': apiKey
    }
  })

  if (!response.ok) {
    throw new Error(`CoinGecko respondió con estado ${response.status}`)
  }

  return response.json()
}

const getUsdToPenRate = async () => {
  const response = await fetch('https://open.er-api.com/v6/latest/USD', {
    headers: { Accept: 'application/json' }
  })

  if (!response.ok) {
    throw new Error(`El servicio de tipo de cambio respondió con estado ${response.status}`)
  }

  const data = await response.json()
  const rate = data?.rates?.PEN

  if (data?.result !== 'success' || typeof rate !== 'number') {
    throw new Error('No se pudo obtener el tipo de cambio USD/PEN')
  }

  return rate
}

export const handler = async (event) => {
  if (event.httpMethod !== 'GET') {
    return json(405, { error: 'Método no permitido' })
  }

  try {
    const action = event.queryStringParameters?.action

    if (action === 'list') {
      const coins = await fetchCoinGecko('/coins/markets', {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: '20',
        page: '1',
        sparkline: 'false'
      })

      return json(200, coins.map((coin) => ({
        CoinInfo: {
          Fullname: coin.name,
          Name: coin.id
        }
      })), 'public, max-age=60, s-maxage=300, stale-while-revalidate=600')
    }

    if (action === 'price') {
      const coin = event.queryStringParameters?.coin ?? ''
      const currency = (event.queryStringParameters?.currency ?? '').toUpperCase()

      if (!/^[a-z0-9-]{1,80}$/.test(coin) || !SUPPORTED_CURRENCIES.has(currency)) {
        return json(400, { error: 'Par de cotización no válido' })
      }

      const coinGeckoCurrency = currency === 'PEN' ? 'usd' : currency.toLowerCase()
      const coins = await fetchCoinGecko('/coins/markets', {
        vs_currency: coinGeckoCurrency,
        ids: coin,
        sparkline: 'false',
        price_change_percentage: '24h'
      })

      const quote = coins[0]
      if (!quote) {
        return json(404, { error: 'Criptomoneda no encontrada' })
      }

      const exchangeRate = currency === 'PEN' ? await getUsdToPenRate() : 1
      const convert = (value) => Number(value) * exchangeRate

      return json(200, {
        IMAGEURL: quote.image,
        PRICE: formatMoney(convert(quote.current_price), currency),
        HIGHDAY: formatMoney(convert(quote.high_24h), currency),
        LOWDAY: formatMoney(convert(quote.low_24h), currency),
        CHANGEPCT24HOUR: `${Number(quote.price_change_percentage_24h ?? 0).toFixed(2)}%`,
        LASTUPDATE: new Intl.DateTimeFormat('es-PE', {
          dateStyle: 'medium',
          timeStyle: 'short',
          timeZone: 'America/Lima'
        }).format(new Date(quote.last_updated))
      }, 'public, max-age=30, s-maxage=60, stale-while-revalidate=120')
    }

    return json(400, { error: 'Acción no válida' })
  } catch (error) {
    console.error('Error en la función de criptomonedas:', error)
    return json(502, { error: 'No se pudieron obtener los datos de mercado' })
  }
}
