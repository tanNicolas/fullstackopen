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
    <>
      <Display text="good" value={stats.good} />
      <Display text="neutral" value={stats.neutral} />
      <Display text="bad" value={stats.bad} />
      <Display text="all" value={stats.total} />
      <Display text="average" value={stats.average} />
      <Display text="positive" value={stats.positivePercent + " %"} />
    </>
  )
}

const Button = (props) => {
  return (
    <button onClick={props.onClick}>{props.text}</button>
  )
}

const Display = (props) => {
  return <div>{props.text} {props.value}</div>
}

export default App