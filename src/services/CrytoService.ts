import axios from "axios"
import type { Pair } from "../type"



function delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms))
}


export async function getCryptos() {
    try {
        const url = 'https://min-api.cryptocompare.com/data/top/mktcapfull?limit=20&tsym=USD'
        const { data: { Data } } = await axios(url)
        
        return Data.map((coin: any) => ({
            CoinInfo: {
                Fullname: coin.CoinInfo.FullName,
                Name: coin.CoinInfo.Name 
            }
        }))
    } catch (error) {
        console.error("Error en getCryptos:", error)
        return []
    }
}


export async function fetchCurrentCryptoPrice(pair: Pair) {
    await delay(800) 
    try {
        const url = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${pair.criptocurrency}&tsyms=${pair.currency}`
        const { data: { DISPLAY } } = await axios(url)
        const result = DISPLAY[pair.criptocurrency][pair.currency]

        return {
            IMAGEURL: `https://cryptocompare.com/${result.IMAGEURL}`,
            PRICE: result.PRICE,
            HIGHDAY: result.HIGHDAY,
            LOWDAY: result.LOWDAY,
            CHANGEPCT24HOUR: result.CHANGEPCT24HOUR + '%',
            LASTUPDATE: result.LASTUPDATE
        }
    } catch (error) {
        console.error("Error en fetchCurrentCryptoPrice:", error)
        throw new Error('Error al obtener el precio')
    }
}