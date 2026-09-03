import CountryInfo from "./CountryInfo"

const CountryResult = ({ filteredResults }) => {
  if (!filteredResults) {
    return null
  }
  const possibleCountries = filteredResults.length
  console.log(possibleCountries)
  if (possibleCountries > 10)
    return (
      <div>Too many matches, specify another filter</div>
    )
  else if (possibleCountries > 1)
    return (
      <div>{filteredResults.map(
        country => <div key={country.name.official}>{country.name.common}</div>
      )}</div>
    )
  else if (possibleCountries === 1) {
    const countryData = filteredResults[0]
    return <CountryInfo countryData={countryData} />
  }
  return <div>No results</div>
}

export default CountryResult