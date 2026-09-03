import axios from 'axios'
import { useEffect, useState } from 'react'
import CountryInfo from './components/CountryInfo'
import CountryInput from './components/CountryInput'
import CountryResult from './components/CountryResult'

const App = () => {

  const [country, setCountry] = useState('')
  const [countriesData, setCountriesData] = useState(null)
  const [countryPreview, setCountryPreview] = useState(null)

  const handleCountryChange = (event) => {
    setCountryPreview(null)
    setCountry(event.target.value)
  }

  const hookCountriesData = () => {
    const request = axios.get('https://studies.cs.helsinki.fi/restcountries/api/all')
    request.then(
      response => setCountriesData(response.data)
    )
  }

  useEffect(hookCountriesData, [])

  const filteredResults = country && countriesData
    ? countriesData.filter(
      x => String(x.name.common).toLocaleLowerCase().includes(country.toLocaleLowerCase())
    )
    : null

  const setPreview = (countryName) => {
    const previewCountry = countriesData.find(x => x.name.common === countryName)
    setCountryPreview(previewCountry)
  }

  return (
    <>
      <CountryInput country={country} handleCountryChange={handleCountryChange} />
      <CountryResult filteredResults={filteredResults} setPreview={setPreview} />
      <CountryInfo countryData={countryPreview} />
    </>
  )
}

export default App
