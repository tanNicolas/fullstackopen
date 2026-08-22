import { useState } from 'react'

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const onGood = () => setGood(good + 1)
  const onNeutral = () => setNeutral(neutral + 1)
  const onBad = () => setBad(bad + 1)

  const total = good + neutral + bad
  const average = (good - bad) / total
  const positivePercent = good / total * 100


  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick={onGood} text="good" />
      <Button onClick={onNeutral} text="neutral" />
      <Button onClick={onBad} text="bad" />
      <h1>statistics</h1>
      <Statistics stats={{ good, neutral, bad, total, average, positivePercent }} />
    </div>
  )
}

const Statistics = ({ stats }) => {
  if (stats.total == 0)
    return <div>No feedback given</div>
  return (
    <table>
      <tbody>
        <StatisticLine text="good" value={stats.good} />
        <StatisticLine text="neutral" value={stats.neutral} />
        <StatisticLine text="bad" value={stats.bad} />
        <StatisticLine text="all" value={stats.total} />
        <StatisticLine text="average" value={stats.average} />
        <StatisticLine text="positive" value={stats.positivePercent + " %"} />
      </tbody>
    </table>
  )
}

const Button = (props) => {
  return (
    <button onClick={props.onClick}>{props.text}</button>
  )
}

const StatisticLine = (props) => {
  return (
    <tr>
      <td>{props.text}</td><td>{props.value}</td>
    </tr>
  )
}

export default App