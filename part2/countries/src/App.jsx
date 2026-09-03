import axios from 'axios'
import { useEffect, useState } from 'react'
import CountryInput from './components/CountryInput'

const App = () => {

  const [country, setCountry] = useState('')
  const [countriesData, setCountriesData] = useState([])

  const handleCountryChange = (event) => {
    setCountry(event.target.value)
    // filterSearch(country)
    console.log(filteredResults.length)
  }

  const hookCountriesData = () => {
    const request = axios.get('https://studies.cs.helsinki.fi/restcountries/api/all')
    request.then(
      response => setCountriesData(response.data)
    )
  }

  useEffect(hookCountriesData, [])

  const filteredResults = countriesData.filter(
      x => String(x.name.common).toLocaleLowerCase().includes(country.toLocaleLowerCase())
    )

  return (
    <div>Find countries <CountryInput country={country} handleCountryChange={handleCountryChange} /></div>
  )
}

export default App
