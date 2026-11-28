import { useEffect } from "react"
import CriptopSeachForm from "./components/CriptopSeachForm"
import { useCryptoStore } from "./store"
import CryptoPriceDisplay from "./components/CryptoPriceDisplay"

function App() {
  const fetchCryptos = useCryptoStore((state) => state.fetchCryptos)
  useEffect(() => { 
    fetchCryptos()
  }, [fetchCryptos])


  return (
    <>
      <div className="container">
          <h1 className="app-title">
              Cotizador de <span>Criptomonedas</span>
          </h1>
          <div className="content">
              <CriptopSeachForm/>
              <CryptoPriceDisplay/>
          </div>
      </div>
    </>
  )
}

export default App
