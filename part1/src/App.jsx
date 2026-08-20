const App = () => {
  const course = 'Half Stack application development'
  const part1 = 'Fundamentals of React'
  const exercises1 = 10
  const part2 = 'Using props to pass data'
  const exercises2 = 7
  const part3 = 'State of a component'
  const exercises3 = 14

  const contents = [
    { part: part1, excercise: exercises1 },
    { part: part2, excercise: exercises2 },
    { part: part3, excercise: exercises3 },
  ]

  const exercisesNumbers = [exercises1, exercises2, exercises3]

  return (
    <div>
      <Header course={course} />
      <Content contents={contents} />
      <Total numbers={exercisesNumbers} />
    </div>
  )
}

const Total = (props) => {
  let total = 0;
  props.numbers.forEach(x => {
    total += x
  })
  return (
    <p>{"Number of exercises "} {total}</p>
  )
}

const Header = (props) => {
  return (
    <h1>{props.course}</h1>
  )
}

const Content = (props) => {
  return (
    <>
      <p>
        {props.contents[0].part} {props.contents[0].excercise}
      </p>
      <p>
        {props.contents[1].part} {props.contents[1].excercise}
      </p>
      <p>
        {props.contents[2].part} {props.contents[2].excercise}
      </p>
    </>
  )
}

export default App