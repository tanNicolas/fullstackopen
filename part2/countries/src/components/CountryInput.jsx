const CountryInput = ({ country, handleCountryChange }) => {
  return (
    <div>
      Find Countries <input value={country} onChange={handleCountryChange} />
    </div>
  )
}

export default CountryInput