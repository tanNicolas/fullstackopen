import axios from 'axios'
import { useEffect, useState } from 'react'

const weatherKey = import.meta.env.VITE_WEATHER_KEY

const WeatherInfo = ({ countryData }) => {

  if (countryData === null)
    return null

  const [weather, setWeather] = useState(null)

  const baseUrl = "https://api.openweathermap.org/data/2.5/weather"

  const isCapitalInfoEmpty = Object.keys(countryData.capitalInfo).length === 0

  const lat = isCapitalInfoEmpty
    ? countryData.latlng[0]
    : countryData.capitalInfo.latlng[0]

  const lng = isCapitalInfoEmpty
    ? countryData.latlng[1]
    : countryData.capitalInfo.latlng[1]

  const weatherEndpoint = `${baseUrl}?lat=${lat}&lon=${lng}&appid=${weatherKey}&units=metric`
  const weatherHook = () => {
    const request = axios.get(weatherEndpoint)
    request.then(
      response => setWeather(response.data)
    )
  }

  useEffect(weatherHook, [])

  if (weather === null)
    return null

  const icon = weather.weather[0].icon
  const iconLink = `https://openweathermap.org/payload/api/media/file/${icon}.png`

  if (!isCapitalInfoEmpty) {
    return (
      <div>
        <h3>Weather in {countryData.capital}</h3>
        <div>Temperature {weather.main.temp} Celcius</div>
        <img src={iconLink} />
        <div>Wind {weather.wind.speed} m/s</div>
      </div>
    )
  }
  return (
    <div>
      <h3>Weather in {countryData.name.common}</h3>
      <div>Temperature {weather.main.temp} Celcius</div>
      <img src={iconLink} />
      <div>Wind {weather.wind.speed} m/s</div>
    </div>
  )
}

export default WeatherInfo