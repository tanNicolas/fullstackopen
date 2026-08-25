import { useState } from 'react'

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const [selected, setSelected] = useState(0)

  const [allVotes, setVotes] = useState([])

  const getRandomAnecdote = () => {
    let randomIndex
    do {
      randomIndex = Math.floor(Math.random() * anecdotes.length)
    } while (randomIndex === selected)
    setSelected(randomIndex)
  }

  const vote = () => {
    setVotes(allVotes.concat(selected))
  }

  const countVotes = (index) => {
    return allVotes.filter(x => x === index).length
  }

  const votesSelected = countVotes(selected)

  const findMostVoted = () => {
    const freqMap = {}
    let maxCount = 0
    let indexMostVoted = null
    for (const num of allVotes) {
      freqMap[num] = (freqMap[num] || 0) + 1

      // e.g. first iteration allVotes = [5]
      // freqMap[5] = (freqMap[5] || 0) + 1;
      // freqMap[5] = (undefined || 0) + 1; // undefined is falsy, so it uses 0
      // freqMap[5] = 0 + 1;
      // freqMap[5] = 1;                    // Result: { 5: 1 }

      if (freqMap[num] > maxCount) {
        maxCount = freqMap[num]
        indexMostVoted = num
      }
    }
    return { indexMostVoted, maxCount }
  }

  const { indexMostVoted, maxCount } = findMostVoted()

  console.log(indexMostVoted)

  if (indexMostVoted === null)
    return (
      <>
        <h1>Anecdote of the day</h1>
        <div>
          {anecdotes[selected]}
        </div>
        <CounterDisplay count={votesSelected} />
        <Button onClick={vote} text="vote" />
        <Button onClick={getRandomAnecdote} text="next anecdote" />
        <h1>No votes yet</h1>
      </>
    )

  return (
    <>
      <h1>Anecdote of the day</h1>
      <div>
        {anecdotes[selected]}
      </div>
      <CounterDisplay count={votesSelected} />
      <Button onClick={vote} text="vote" />
      <Button onClick={getRandomAnecdote} text="next anecdote" />
      <h1>Anecdote with most votes</h1>
      <div>
        {anecdotes[indexMostVoted]}
      </div>
      <CounterDisplay count={maxCount} />
    </>
  )
}

const Button = (props) => {
  return (
    <button onClick={props.onClick}>{props.text}</button>
  )
}

const CounterDisplay = (props) => {
  return (
    <div>Has {props.count} votes.</div>
  )
}

export default App