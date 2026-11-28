import { useMemo } from "react"
import { useCryptoStore } from "../store"
import Spinner from "./Spinner" 

export default function CryptoPriceDisplay() {
    const result = useCryptoStore((state) => state.result)
    const loading = useCryptoStore((state) => state.loading) 


    const hasResult = useMemo(() => !loading && result.PRICE !== '', [result, loading])

    if (loading) return (
        <div style={{ padding: '5rem 0' }}>
            <Spinner />
        </div>
    )

    return (
        <div className="result-wrapper">
            {hasResult && (
                <>
                    <h2>Cotización</h2>
                    <div className="result">
                        <img 
                            src={result.IMAGEURL} 
                            alt="Imagen de la criptomoneda" 
                        />
                        <div>
                            <p>El precio es de: <span>{result.PRICE}</span></p>
                            <p>Precio más alto del día: <span>{result.HIGHDAY}</span></p>
                            <p>Precio más bajo del día: <span>{result.LOWDAY}</span></p>
                            <p>Variación últimas 24h: 
                                <span style={{ 
                                    color: result.CHANGEPCT24HOUR.includes('-') ? '#ea3943' : '#0CB387',
                                    fontWeight: 'bold'
                                }}>
                                    {` ${result.CHANGEPCT24HOUR}`}
                                </span>
                            </p>
                            <p>Última actualización: <span>{result.LASTUPDATE}</span></p>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}