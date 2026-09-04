import axios from 'axios'
import { useEffect, useState } from 'react'

const weatherKey = import.meta.env.VITE_WEATHER_KEY

const WeatherInfo = ({ countryData }) => {

  if (countryData === null)
    return null

  const [weather, setWeather] = useState(null)
  const capitalLat = countryData.capitalInfo.latlng[0]
  const capitalLng = countryData.capitalInfo.latlng[1]
  const baseUrl = "https://api.openweathermap.org/data/2.5/weather"
  const weatherEndpoint = `${baseUrl}?lat=${capitalLat}&lon=${capitalLng}&appid=${weatherKey}&units=metric`

  const weatherHook = () => {
    const request = axios.get(weatherEndpoint)
    request.then(
      response => setWeather(response.data)
    )
  }

  useEffect(weatherHook, [])

  if (weather === null)
    return null

  return (
    <div>
      <h3>Weather in {countryData.capital}</h3>
      <div>Temperature {weather.main.temp} Celcius</div>
    </div>
  )

}

export default WeatherInfo