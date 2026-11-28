import { useState, type ChangeEvent, type FormEvent } from "react"
import { currencies } from "../data"
import { useCryptoStore } from "../store"
import type { Pair } from "../type"
import ErrorMessage from "./ErrorMessage"

export default function CriptopSeachForm() {
  const criptocurrencies = useCryptoStore((state) => state.cryptocurrencies)
  const fetchData = useCryptoStore((state) => state.fetchData)
  const apiError = useCryptoStore((state) => state.error)
  const loading = useCryptoStore((state) => state.loading)

  const [pair, setPair] = useState<Pair>({
    currency: '',
    criptocurrency: ''
  })



  const [error, setError] = useState('')

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setPair({
      ...pair,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(Object.values(pair).includes('')){
        setError('Todos los campos son Obligatorios')
        return
    }
    setError('')
    fetchData(pair)
   
  }

  return (
    <form 
    className='form' 
    onSubmit={handleSubmit}
    >
      
      {(error || apiError) && <ErrorMessage>{error || apiError}</ErrorMessage>}
      <div className='field'>
        <label htmlFor='currency'>Moneda:</label>
        <select 
          id='currency'                  
          name='currency' 
          value={pair.currency}
          onChange={handleChange}
        >
          <option value="">-- Seleccione --</option>
          {currencies.map(currency => (
            <option key={currency.code} value={currency.code}>
              {currency.name}
            </option>
          ))}
        </select>
      </div>

      <div className='field'>
        <label htmlFor='criptocurrency'>Criptomoneda:</label>
        <select 
          id='criptocurrency'            
          name='criptocurrency' 
          value={pair.criptocurrency}
          onChange={handleChange}
          disabled={loading || criptocurrencies.length === 0}
        >
          <option value="">-- Seleccione --</option>

          {criptocurrencies.map(crypto => (
            <option 
              key={crypto.CoinInfo.Name} 
              value={crypto.CoinInfo.Name}
            >
              {crypto.CoinInfo.Fullname}
            </option>
          ))}
        </select>
      </div>

      <input type='submit' value={loading ? 'Consultando...' : 'Cotizar'} disabled={loading} />
    </form>
  )
}
