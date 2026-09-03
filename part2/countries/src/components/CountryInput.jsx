const CountryInput = ({ country, handleCountryChange }) => {
  return (
    <input value={country} onChange={handleCountryChange} />
  )
}

export default CountryInput