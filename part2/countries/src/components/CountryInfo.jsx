import WeatherInfo from "./WeatherInfo"

const CountryInfo = ({ countryData }) => {

  if (countryData === null)
    return null

  return (
    <div>
      <h2>{countryData.name.common}</h2>
      <div>Capital {countryData.capital}</div>
      <div>Area {countryData.area}</div>
      <h3>Languages</h3>
      <ul>
        {Object.entries(countryData.languages).map(
          ([key, value]) => <li key={key}>{value}</li>
        )}
      </ul>
      <div><img src={countryData.flags.png}></img></div>
      <WeatherInfo countryData={countryData} />
    </div>
  )
}

export default CountryInfo