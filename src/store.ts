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
    fetchCryptos: () => Promise<void>
    fetchData: (pair: Pair) => Promise<void>
}

export const useCryptoStore = create<CryptoStore>()(
    devtools((set) => ({
        cryptocurrencies: [],
        result: { ...initialResult },
        loading: false,

       fetchCryptos: async () => {
            set(() => ({ loading: true })) 
            await new Promise(resolve => setTimeout(resolve, 500))
            try {
                const cryptocurrencies = await getCryptos()
                set(() => ({
                    cryptocurrencies: cryptocurrencies ?? [],
                    loading: false 
                }))
            } catch (error) {
                console.error('Error al cargar criptos:', error)
                set(() => ({ loading: false })) 
            }
        },

       fetchData: async (pair) => {
    set(() => ({ loading: true, result: initialResult }))
    try {
        const result = await fetchCurrentCryptoPrice(pair)
        set(() => ({
            result,
            loading: false
        }))
    } catch (error) {
        set(() => ({
            loading: false,
            result: initialResult 
        }))
    }
}
    }))
)