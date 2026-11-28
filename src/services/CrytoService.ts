import axios from "axios"
import { CryptoCurrenciesResponseSchema, CryptoPriceSchema } from "../schema/crypto-schema"
import type { Pair } from "../type"

const cryptoApi = axios.create({
    baseURL: '/.netlify/functions/crypto',
    timeout: 15_000
})

export async function getCryptos() {
    try {
        const { data } = await cryptoApi.get('', {
            params: { action: 'list' }
        })

        return CryptoCurrenciesResponseSchema.parse(data)
    } catch (error) {
        console.error("Error en getCryptos:", error)
        throw new Error('No se pudo cargar la lista de criptomonedas')
    }
}


export async function fetchCurrentCryptoPrice(pair: Pair) {
    try {
        const { data } = await cryptoApi.get('', {
            params: {
                action: 'price',
                coin: pair.criptocurrency,
                currency: pair.currency
            }
        })

        return CryptoPriceSchema.parse(data)
    } catch (error) {
        console.error("Error en fetchCurrentCryptoPrice:", error)
        throw new Error('No se pudo obtener la cotización en este momento')
    }
}
