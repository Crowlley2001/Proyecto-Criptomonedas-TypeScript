import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import type { Cryptocurrency, CryptoPrice, Pair } from './type'
import { fetchCurrentCryptoPrice, getCryptos } from './services/CrytoService'


const initialResult: CryptoPrice = {
    IMAGEURL: '',
    PRICE: '',
    HIGHDAY: '',
    LOWDAY: '',
    CHANGEPCT24HOUR: '',
    LASTUPDATE: ''
}

type CryptoStore = {
    cryptocurrencies: Cryptocurrency[]
    result: CryptoPrice
    loading: boolean
    error: string
    fetchCryptos: () => Promise<void>
    fetchData: (pair: Pair) => Promise<void>
}

export const useCryptoStore = create<CryptoStore>()(
    devtools((set) => ({
        cryptocurrencies: [],
        result: { ...initialResult },
        loading: false,
        error: '',

       fetchCryptos: async () => {
            set(() => ({ loading: true, error: '' }))
            try {
                const cryptocurrencies = await getCryptos()
                set(() => ({
                    cryptocurrencies,
                    loading: false,
                    error: ''
                }))
            } catch (error) {
                console.error('Error al cargar criptos:', error)
                set(() => ({
                    cryptocurrencies: [],
                    loading: false,
                    error: error instanceof Error ? error.message : 'No se pudieron cargar los datos'
                }))
            }
        },

       fetchData: async (pair) => {
    set(() => ({ loading: true, result: initialResult, error: '' }))
    try {
        const result = await fetchCurrentCryptoPrice(pair)
        set(() => ({
            result,
            loading: false,
            error: ''
        }))
    } catch (error) {
        set(() => ({
            loading: false,
            result: initialResult,
            error: error instanceof Error ? error.message : 'No se pudo obtener la cotización'
        }))
    }
}
    }))
)
